import { useSets } from "../hooks/useSets";
import { useCompBySet } from "../hooks/useCompBySet";
import {
  Table,
  TableBody,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  MenuItem,
  Select,
} from "@mui/material";
import {
  StyledTableCellComp,
  StyledTableRowComp,
} from "../components/tablesComponents/styledTables";
import { CompsIcon } from "./tablesComponents/styledIcons";

export default function CompMinTable({ onSelectComp }) {
  const { sets, setId, setSetId } = useSets();
  const { comps } = useCompBySet(setId);

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{ maxHeight: 300, minHeight: 300, overflow: "auto" }}
      >
        <Table
          size="small"
          stickyHeader
          sx={{ minWidth: 200 }}
          aria-label="comps mini table"
        >
          <TableHead>
            <TableRow>
              {/* Coluna Set */}
              <StyledTableCellComp align="center" sx={{ width: 60 }}>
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
            </TableRow>
          </TableHead>

          <TableBody>
            {comps.map((c) => (
              <StyledTableRowComp key={c.id}>
                <StyledTableCellComp>{c.setNumber}</StyledTableCellComp>
                <StyledTableCellComp
                  onClick={() => onSelectComp({ name: c.name, setId: c.setId })}
                  sx={{ cursor: "pointer", '&:hover': {backgroundColor: "gray"} }}
                >
                  {c.name}
                </StyledTableCellComp>
              </StyledTableRowComp>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
