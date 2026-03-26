import { useSets } from "../hooks/useSets";
import { useCompBySet } from "../hooks/useCompBySet";
import {
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  MenuItem,
  Select,
  Tooltip,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  StyledTableCellComp,
  StyledTableRowComp,
} from "../components/tablesComponents/styledTables";
import {
  AddTraitIcon,
  RemoveMatchIcon,
  CompsIcon,
  HomeIcon,
  SaveItemIcon,
} from "./tablesComponents/styledIcons";
import AddCompDialog from "./addComp/addCompDialog";
import { useState } from "react";
import ConfirmDialog from "./tablesComponents/ConfirmDialog";

export default function CompFullTable() {
  const { sets, setId, setSetId } = useSets();
  const { comps, deleteComp, addComp } = useCompBySet(setId);

  //props alert
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "",
    variant: "",
  });

  // add & alert
  const handleAddComp = async (FormData) => {
    const a = await addComp(FormData);
    if (a === false) {
      setOpenAddDialog(true);
      setAlert({
        open: true,
        message: "Campos obrigatórios não preenchidos!",
        severity: "error",
        variant: "filled",
      });
    } else {
      setAlert({
        open: true,
        message: "composição Adicionada!",
        severity: "success",
        variant: "filled",
      });
    }
  };

  // del & alert
  const handleConfirmDelete = async () => {
    const d = await deleteComp(selectedId);
    if (d) {
      setOpenDialog(false);
      setAlert({
        open: true,
        message: "Composição excluída com sucesso!",
        severity: "info",
        variant: "filled",
      });
    } else {
      setOpenDialog(true);
      setAlert({
        open: true,
        message: "Erro ao excluir composição!",
        severity: "error",
        variant: "filled",
      });
    }
  };

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [openAddDialog, setOpenAddDialog] = useState(false);

  // abrir dialog
  const handleOpenDialog = (id) => {
    setSelectedId(id);
    setOpenDialog(true);
  };

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{  overflow: "auto" }}
      >
        <Table stickyHeader sx={{ minWidth: 600 }} aria-label="comps table">
          <TableHead>
            <TableRow>
              <StyledTableCellComp align="center" sx={{ width: 60 }}>
                <Tooltip title="Adicionar Composição">
                  <IconButton
                    color="primary"
                    onClick={() => setOpenAddDialog(true)}
                  >
                    <SaveItemIcon />
                  </IconButton>
                </Tooltip>
              </StyledTableCellComp>

              {/* Coluna Set */}
              <StyledTableCellComp align="center">
                <Select
                  value={setId}
                  onChange={(e) => setSetId(e.target.value)}
                  size="small"
                  displayEmpty
                  renderValue={() => "Set"}
                  sx={{ color: "black", bgcolor: "white" }}
                >
                  {sets.map((s) => (
                    <MenuItem key={s.id} value={s.setNumber}>
                      {s.setNumber}
                    </MenuItem>
                  ))}
                </Select>
              </StyledTableCellComp>

              <StyledTableCellComp>
                Name <CompsIcon />
              </StyledTableCellComp>
              <StyledTableCellComp>
                Traits <AddTraitIcon />
              </StyledTableCellComp>
              <StyledTableCellComp>
                Style <HomeIcon />
              </StyledTableCellComp>
            </TableRow>
          </TableHead>

          <TableBody>
            {comps.map((c) => (
              <StyledTableRowComp key={c.id}>
                <StyledTableCellComp align="center">
                  <Tooltip title="Excluir Composição">
                    <IconButton
                      color="error"
                      onClick={() => handleOpenDialog(c.id)}
                    >
                      <RemoveMatchIcon />
                    </IconButton>
                  </Tooltip>
                </StyledTableCellComp>
                <StyledTableCellComp>{c.setNumber}</StyledTableCellComp>
                <StyledTableCellComp>{c.name}</StyledTableCellComp>
                <StyledTableCellComp>{c.traits}</StyledTableCellComp>
                <StyledTableCellComp>{c.style}</StyledTableCellComp>
              </StyledTableRowComp>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* janela de excluir Partida */}
      <ConfirmDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        onConfirm={handleConfirmDelete}
        title="Deseja excluir essa Composição?"
        confirmLabel="Exclude"
        confirmColor="error"
      />

      {/* janela de Adicionar partida */}
      <AddCompDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
        onSave={handleAddComp}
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
