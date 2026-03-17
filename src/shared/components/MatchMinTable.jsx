import { useEffect, useState } from "react";
import { Select, MenuItem } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { CompIcon, CommentIcon } from "./StyleIcons";
import { PlacementIconRow } from "./PlacementIconRow";
import { StyledTableCell, StyledTableRow } from "./styleTable";

export default function MatchMinTable() {
  const [matches, setMatches] = useState([]);
  const [patchNumber, setPatchNumber] = useState("");
  const [patches, setPatches] = useState([]);

  useEffect(() => {
    if (patchNumber) {
      fetch(`https://localhost:7032/matches/patch/${patchNumber}`)
        .then((res) => res.json())
        .then((data) => setMatches(data))
        .catch((err) => console.error("Erro ao buscar matches:", err));
    }
  }, [patchNumber]);

  useEffect(() => {
    fetch("https://localhost:7032/api/patches")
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
    <TableContainer component={Paper} sx={{ maxHeight: 400, overflow: "auto" }}>
      <Table stickyHeader sx={{ minWidth: 600 }} aria-label="matches min table">
        <TableHead>
          <TableRow>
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
              Comp <CompIcon />
            </StyledTableCell>
            <StyledTableCell>Placement</StyledTableCell>
            <StyledTableCell>
              Comment <CommentIcon />
            </StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {matches.map((m) => (
            <StyledTableRow key={m.id}>
              <StyledTableCell>{m.patchnumber}</StyledTableCell>
              <StyledTableCell>{m.compname}</StyledTableCell>
              <StyledTableCell>
                <PlacementIconRow value={m.placement} />
              </StyledTableCell>
              <StyledTableCell>{m.comment}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
