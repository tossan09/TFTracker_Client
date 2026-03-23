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

export default function CompFullTable() {
  const { sets, setId, setSetId } = useSets();
  const { comps } = useCompBySet(setId);

  return (
    <TableContainer component={Paper} sx={{ maxHeight: 450, overflow: "auto" }}>
      <Table stickyHeader sx={{ minWidth: 600 }} aria-label="comps table">
        <TableHead>
          <TableRow>
            <StyledTableCellComp align="center">
              <Tooltip title="Adicionar Composição">
                <IconButton color="primary">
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
                  <IconButton color="error">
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
  );
}
