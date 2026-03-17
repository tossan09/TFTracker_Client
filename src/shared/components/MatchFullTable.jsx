import { useEffect, useState } from "react";
import {
  Select,
  MenuItem,
  Tooltip,
  IconButton,
  DialogContent,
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
  AddMatchIcon,
  BoolFalseIcon,
  CommentIcon,
  CompIcon,
  RemoveMatchIcon,
} from "./StyleIcons";
import { HpIconRow } from "./HpIconRow";
import { PlacementIconRow } from "./PlacementIconRow";

import { Dialog, DialogTitle, DialogActions, Button } from "@mui/material";
import { StyledTableCell, StyledTableRow } from "./styleTable";
import AddMatchDialog from "./addmatch/AddMatchDialog";

export default function MatchFullTable() {
  const [matches, setMatches] = useState([]);
  const [patchNumber, setPatchNumber] = useState("");
  const [patches, setPatches] = useState([]);

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [openAddDialog, setOpenAddDialog] = useState(false);

  const [openComment, setOpenComment] = useState(null);

  // Função para abrir o Dialog
  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  // Função para remover partida
  const handleConfirmDelete = async () => {
    try {
      const res = await fetch(`https://localhost:7032/matches/${selectedId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setMatches((prev) => prev.filter((m) => m.id !== selectedId));
      }
    } catch (err) {
      console.error(err);
    }
    setOpenDialog(false);
  };

  // funcao para adicionar partida
  const handleAddMatch = async (formData) => {
    try {
      const res = await fetch("https://localhost:7032/matches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        const newMatch = await res.json();
        setMatches((prev) => [...prev, newMatch]);
      }
    } catch (err) {
      console.error("Erro ao adicionar partida:", err);
    }
  };

  useEffect(() => {
    if (patchNumber) {
      fetch(`https://localhost:7032/matches/patch/${patchNumber}`) // match
        .then((res) => res.json())
        .then((data) => setMatches(data))
        .catch((err) => console.error("Erro ao buscar matches:", err));
    }
  }, [patchNumber]);

  useEffect(() => {
    fetch("https://localhost:7032/api/patches") // patch
      .then((res) => res.json())
      .then((data) => {
        setPatches(data); // iniciar com ultimo patch registrado
        if (data.length > 0) {
          const lastPatch = data[0].patch_number;
          setPatchNumber(lastPatch);
        }
      })
      .catch((err) => console.error("Erro ao buscar patches:", err));
  }, []);

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{ maxHeight: 500, overflow: "auto" }}
      >
        <Table sx={{ minWidth: 900 }} aria-label="matches full table">
          <TableHead>
            <TableRow>
              <StyledTableCell align="center">
                <Tooltip title="Adicionar Partida">
                  <IconButton
                    color="primary"
                    onClick={() => setOpenAddDialog(true)}
                  >
                    <AddMatchIcon />
                  </IconButton>
                </Tooltip>
              </StyledTableCell>

              <StyledTableCell align="center">
                <Select
                  value={patchNumber}
                  onChange={(e) => setPatchNumber(e.target.value)}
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
                Comp
                <CompIcon />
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
      
      <Dialog open={!!openComment} onClose={() => setOpenComment(null)}>
        <DialogTitle>Full Comment</DialogTitle>
        <DialogContent>
          <p style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {openComment}
          </p>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenComment(null)}>Fechar</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Deseja excluir esta partida?</DialogTitle>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancelar</Button>
          <Button color="error" onClick={handleConfirmDelete}>
            Excluir
          </Button>
        </DialogActions>
      </Dialog>

      <AddMatchDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
        onSave={handleAddMatch}
      />
    </>
  );
}
