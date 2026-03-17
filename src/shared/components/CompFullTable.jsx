import { useEffect, useState } from "react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

import {
  StyledTableCell,
  StyledTableRow,
} from "../components/tablesComponents/styledTables";

export default function CompFullTable() {
  const [comps, setComps] = useState([]);

  useEffect(() => {
    fetch(`https://localhost:7032/comps`)
      .then((res) => res.json())
      .then((data) => setComps(data))
      .catch((err) => console.error("Erro ao buscar comps:", err));
  });

  return (
    <TableContainer component={Paper} sx={{ maxHeight: 400, overflow: "auto" }}>
      <Table stickyHeader sx={{ minWidth: 600 }} aria-label="matches min table">
        <TableHead>
          <TableRow>
            <StyledTableCell>Name</StyledTableCell>
            <StyledTableCell>Traits</StyledTableCell>
            <StyledTableCell>Style</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {comps.map((c) => (
            <StyledTableRow key={c.id}>
              <StyledTableCell>{c.name}</StyledTableCell>
              <StyledTableCell>{c.traits}</StyledTableCell>
              <StyledTableCell>{c.style}</StyledTableCell>
            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
