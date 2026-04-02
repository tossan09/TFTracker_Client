import { useState } from "react";
import {
  Select,
  MenuItem,
  Tooltip,
  IconButton,
  DialogContent,
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
  Alert,
  Snackbar,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  GoldIconHead,
  GoldIconRow,
  HpIconHead,
  XpIconHead,
  XpIconRow,
  BoolTrueIcon,
  PlacementIcon,
  SaveItemIcon,
  BoolFalseIcon,
  CommentIcon,
  CompIcon,
  RemoveMatchIcon,
} from "./tablesComponents/styledIcons";
import ConfirmDialog from "./tablesComponents/ConfirmDialog";
import { HpIconRow } from "./tablesComponents/HpIconRow";
import { PlacementIconRow } from "./tablesComponents/PlacementIconRow";
import {
  StyledTableCell,
  StyledTableRow,
} from "./tablesComponents/styledTables";
import AddMatchDialog from "./addmatch/AddMatchDialog";
import { useMatches } from "../hooks/useMatches";
import { usePatches } from "../hooks/usePatches";
import { Link } from "react-router-dom";

export default function MatchFullTable({ onPatchChange }) {
  const { patches, patchNumber, setPatchNumber } = usePatches();
  const { matches, addMatch, deleteMatch } = useMatches(patchNumber);

  const handlePatchChange = (e) => {
    setPatchNumber(e.target.value);
    onPatchChange(e.target.value);
  };

  //props alert
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "",
    variant: "",
  });

  // del & alert
  const handleConfirmDelete = async (id) => {
    const d = await deleteMatch(selectedId);
    if (d) {
      setOpenDialog(false);
      setAlert({
        open: true,
        message: d.message,
        severity: d.success ? "info" : "error",
        variant: "filled",
      });
      if (d.success) {
        setOpenDialog(false);
      }
    }
  };

  // add & alert
  const handleAddMatch = async (FormData) => {
    const a = await addMatch(FormData);
    if (!a.success) {
      setOpenAddDialog(true);
      setAlert({
        open: true,
        message: a.message,
        severity: "error",
        variant: "filled",
      });
    } else {
      setAlert({
        open: true,
        message: a.message,
        severity: "success",
        variant: "filled",
      });
    }
  };

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openComment, setOpenComment] = useState(null);

  // abrir dialog
  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  return (
    <>
      {/* cabecalho da tabela */}
      <TableContainer
        component={Paper}
        sx={{ maxHeight: 450, overflow: "auto" }}
      >
        <Table aria-label="matches full table">
          <TableHead>
            <TableRow>
              <StyledTableCell align="center">
                <Tooltip title="Adicionar Partida">
                  <IconButton
                    color="primary"
                    onClick={() => setOpenAddDialog(true)}
                  >
                    <SaveItemIcon />
                  </IconButton>
                </Tooltip>
              </StyledTableCell>

              <StyledTableCell align="center">
                <Select
                  value={patchNumber}
                  onChange={handlePatchChange}
                  size="small"
                  displayEmpty
                  renderValue={() => "Patch"}
                  sx={{
                    color: "black",
                    bgcolor: "white",
                  }}
                >
                  {patches.map((p) => (
                    <MenuItem key={p.id} value={p.patch_number}>
                      {p.patch_number}
                    </MenuItem>
                  ))}
                </Select>
              </StyledTableCell>
              <StyledTableCell>
                <Link
                  to="/Comps"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  Comp <CompIcon />
                </Link>
              </StyledTableCell>

              <StyledTableCell>
                Placement
                <PlacementIcon />
              </StyledTableCell>
              <StyledTableCell>
                Final Level
                <XpIconHead />{" "}
              </StyledTableCell>
              <StyledTableCell>
                Gold 3-2
                <GoldIconHead />
              </StyledTableCell>
              <StyledTableCell>
                Gold 4-1
                <GoldIconHead />
              </StyledTableCell>
              <StyledTableCell>
                HP 3-2
                <HpIconHead />
              </StyledTableCell>

              <StyledTableCell>Forced</StyledTableCell>
              <StyledTableCell>Contested</StyledTableCell>
              <StyledTableCell>
                Comment
                <CommentIcon />
              </StyledTableCell>
            </TableRow>
          </TableHead>
          {/* linhas da tabela */}
          <TableBody>
            {matches.map((m) => (
              <StyledTableRow key={m.id}>
                <StyledTableCell align="center">
                  <Tooltip title="Excluir Partida">
                    <IconButton
                      color="error"
                      onClick={() => handleOpenDialog(m.id)}
                    >
                      <RemoveMatchIcon />
                    </IconButton>
                  </Tooltip>
                </StyledTableCell>
                <StyledTableCell>{m.patchnumber}</StyledTableCell>
                <StyledTableCell>{m.compname}</StyledTableCell>
                <StyledTableCell>
                  <PlacementIconRow value={m.placement} />
                </StyledTableCell>
                <StyledTableCell>
                  {m.finallevel} <XpIconRow />{" "}
                </StyledTableCell>
                <StyledTableCell>
                  {m.goldstage32} <GoldIconRow />
                </StyledTableCell>
                <StyledTableCell>
                  {m.goldstage41} <GoldIconRow />
                </StyledTableCell>
                <StyledTableCell>
                  {m.hpstage32} <HpIconRow value={m.hpstage32} />
                </StyledTableCell>
                <StyledTableCell>
                  {m.forced ? <BoolTrueIcon /> : <BoolFalseIcon />}
                </StyledTableCell>
                <StyledTableCell>
                  {m.contested ? <BoolTrueIcon /> : <BoolFalseIcon />}
                </StyledTableCell>
                <StyledTableCell>
                  {m.comment && m.comment.length > 30 ? (
                    <>
                      {m.comment.slice(0, 20)}...
                      <Button
                        size="small"
                        onClick={() => setOpenComment(m.comment)}
                      >
                        Ver mais
                      </Button>
                    </>
                  ) : (
                    m.comment
                  )}
                </StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* janela de comentario */}
      <Dialog open={!!openComment} onClose={() => setOpenComment(null)}>
        <DialogTitle>Full Comment</DialogTitle>
        <DialogContent>
          <p style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {openComment}
          </p>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenComment(null)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* janela de excluir Partida */}
      <ConfirmDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onConfirm={handleConfirmDelete}
        title="Deseja excluir essa Partida?"
        confirmLabel="Exclude"
        confirmColor="error"
      />

      {/* janela de Adicionar partida */}
      <AddMatchDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
        onSave={handleAddMatch}
      />

      {/* janela Alert*/}
      <Snackbar
        open={alert.open}
        autoHideDuration={5000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setAlert({ ...alert, open: false })}
          message={alert.message}
          severity={alert.severity}
          variant={alert.variant}
          sx={{ width: "100%" }}
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </>
  );
}
