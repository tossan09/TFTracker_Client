import { useState } from "react";
import { usePatches } from "../hooks/usePatches";
import {
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tooltip,
  IconButton,
  Snackbar,
  Alert,
} from "@mui/material";
import {
  StyledTableCellComp,
  StyledTableRowComp,
} from "../components/tablesComponents/styledTables";
import {
  CompsIcon,
  RemoveMatchIcon,
  SaveItemIcon,
} from "./tablesComponents/styledIcons";
import AddPatchDialog from "./addPatchSet/AddPatchDialog";

export default function PatchTable() {
  const { patches, addPatch } = usePatches();
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "",
    variant: "",
  });

  const handleAddPatch = async (FormData) => {
    const a = await addPatch(FormData);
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
        message: "Patch Adicionado!",
        severity: "success",
        variant: "filled",
      });
    }
  };

  return (
    <>
      <TableContainer component={Paper} sx={{ overflow: "auto" }}>
        <Table
          size="small"
          stickyHeader
          sx={{ minWidth: 200 }}
          aria-label="patches mini table"
        >
          <TableHead>
            <TableRow>
              <StyledTableCellComp align="center" sx={{ width: 60 }}>
                <Tooltip title="Adicionar Patch">
                  <IconButton
                    color="primary"
                    onClick={() => setOpenAddDialog(true)}
                  >
                    <SaveItemIcon />
                  </IconButton>
                </Tooltip>
              </StyledTableCellComp>

              <StyledTableCellComp>
                Patch <CompsIcon />
              </StyledTableCellComp>

              <StyledTableCellComp>
                Set <CompsIcon />
              </StyledTableCellComp>
            </TableRow>
          </TableHead>

          <TableBody>
            {patches.map((p) => (
              <StyledTableRowComp key={p.id}>
                <StyledTableCellComp></StyledTableCellComp>
                <StyledTableCellComp>{p.patch_number}</StyledTableCellComp>
                <StyledTableCellComp>{p.set_id}</StyledTableCellComp>
              </StyledTableRowComp>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <AddPatchDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
        onSave={handleAddPatch}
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
