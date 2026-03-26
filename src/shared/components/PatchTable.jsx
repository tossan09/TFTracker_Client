import { useSets } from "../hooks/useSets";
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

export default function PatchTable() {
  const { patches } = usePatches();

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{  overflow: "auto" }}
      >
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
                    // onClick
                  >
                    <SaveItemIcon />
                  </IconButton>
                </Tooltip>
              </StyledTableCellComp>

              {/* Coluna Set */}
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
                <StyledTableCellComp align="center">
                  <Tooltip title="Excluir Patch">
                    <IconButton
                      color="error"
                      onClick={() => handleOpenDialog(p.id)}
                    >
                      <RemoveMatchIcon />
                    </IconButton>
                  </Tooltip>
                </StyledTableCellComp>
                <StyledTableCellComp>{p.patch_number}</StyledTableCellComp>
                <StyledTableCellComp>{p.set_id}</StyledTableCellComp>
              </StyledTableRowComp>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
