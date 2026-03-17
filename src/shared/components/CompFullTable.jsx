import { useEffect, useState } from "react";
import { styled } from "@mui/material/styles";
import { Select, MenuItem } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
    textAlign: "center",
    verticalAlign: "middle",
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
    textAlign: "center",
    verticalAlign: "middle",
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

//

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
