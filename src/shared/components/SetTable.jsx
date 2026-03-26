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

export default function SetTable() {
  const { sets } = useSets();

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
          aria-label="Sets mini table"
        >
          <TableHead>
            <TableRow>
              <StyledTableCellComp align="center" sx={{ width: 60 }}>
                <Tooltip title="Adicionar Set">
                  <IconButton
                    color="primary"
                    // onClick
                  >
                    <SaveItemIcon />
                  </IconButton>
                </Tooltip>
              </StyledTableCellComp>

              <StyledTableCellComp>
                Id Set<CompsIcon />
              </StyledTableCellComp>

              <StyledTableCellComp>
                Set <CompsIcon />
              </StyledTableCellComp>
            </TableRow>
          </TableHead>

          <TableBody>
            {sets.map((s) => (
              <StyledTableRowComp key={s.id}>
                <StyledTableCellComp align="center">
                  <Tooltip title="Excluir Set">
                    <IconButton
                      color="error"
                      //   onClick={() => handleOpenDialog(s.id)}
                    >
                      <RemoveMatchIcon />
                    </IconButton>
                  </Tooltip>
                </StyledTableCellComp>
                <StyledTableCellComp>{s.id}</StyledTableCellComp>
                <StyledTableCellComp>{s.setNumber}</StyledTableCellComp>
              </StyledTableRowComp>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
