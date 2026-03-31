import { useState } from "react";
import { useSets } from "../hooks/useSets";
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
import AddSetDialog from "./addPatchSet/AddSetDialog";

export default function SetTable() {
  const { sets, addSet } = useSets();

  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "",
    variant: "",
  });

  const handleAddSet = async (FormData) => {
    const a = await addSet(FormData);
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
          aria-label="Sets mini table"
        >
          <TableHead>
            <TableRow>
              <StyledTableCellComp align="center" sx={{ width: 60 }}>
                <Tooltip title="Adicionar Set">
                  <IconButton
                    color="primary"
                    onClick={() => setOpenAddDialog(true)}
                  >
                    <SaveItemIcon />
                  </IconButton>
                </Tooltip>
              </StyledTableCellComp>

              <StyledTableCellComp>
                Set <CompsIcon />
              </StyledTableCellComp>
            </TableRow>
          </TableHead>

          <TableBody>
            {sets.map((s) => (
              <StyledTableRowComp key={s.id}>
                <StyledTableCellComp>{s.id}</StyledTableCellComp>
                <StyledTableCellComp>{s.setNumber}</StyledTableCellComp>
              </StyledTableRowComp>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <AddSetDialog
        open={openAddDialog}
        onClose={() => setOpenAddDialog(false)}
        onSave={handleAddSet}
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
