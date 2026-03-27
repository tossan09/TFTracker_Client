import { Select, MenuItem } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  CompIcon,
  CommentIcon,
  PlacementIcon,
} from "./tablesComponents/styledIcons";
import { PlacementIconRow } from "./tablesComponents/PlacementIconRow";
import {
  StyledTableCell,
  StyledTableRow,
} from "./tablesComponents/styledTables";
import { useMatches } from "../hooks/useMatches";
import { usePatches } from "../hooks/usePatches";
import { Link } from "react-router-dom";

export default function MatchMinTable({ onPatchChange }) {
  const { patches, patchNumber, setPatchNumber } = usePatches();
  const { matches } = useMatches(patchNumber);

  const handlePatchChange = (e) => {
    setPatchNumber(e.target.value);
    onPatchChange(e.target.value);
  };

  return (
    <TableContainer component={Paper} sx={{ maxHeight: 400, overflow: "auto" }}>
      <Table stickyHeader sx={{ minWidth: 600 }} aria-label="matches min table">
        <TableHead>
          <TableRow>
            <StyledTableCell align="center" sx={{ width: 60 }}>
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
              Placement <PlacementIcon />
            </StyledTableCell>
            <StyledTableCell>
              Comment <CommentIcon />
            </StyledTableCell>
          </TableRow>
        </TableHead>
        {/* linhas da tabela */}
        <TableBody>
          {matches.map((m) => (
            <StyledTableRow key={m.id}>
              <StyledTableCell>{m.patchnumber}</StyledTableCell>
              <StyledTableCell>{m.compname}</StyledTableCell>
              <StyledTableCell>
                <PlacementIconRow value={m.placement} />
              </StyledTableCell>
              <StyledTableCell>
                {m.comment && m.comment.length > 25 ? (
                  <>{m.comment.slice(0, 25)}...</>
                ) : (
                  m.comment
                )}
              </StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
