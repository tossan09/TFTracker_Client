import { useEffect, useState } from "react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  StyledTableCellComp,
  StyledTableRowComp,
} from "../components/tablesComponents/styledTables";
import { IconButton, Tooltip } from "@mui/material";
import {
  AddTraitIcon,
  RemoveMatchIcon,
  CompsIcon,
  HomeIcon,
  SaveItemIcon,
} from "./tablesComponents/styledIcons";

export default function CompFullTable() {
  const [comps, setComps] = useState([]);

  useEffect(() => {
    fetch(`https://localhost:7032/comps`)
      .then((res) => res.json())
      .then((data) => setComps(data))
      .catch((err) => console.error("Erro ao buscar comps:", err));
  });

  return (
    <TableContainer
      component={Paper}
      sx={{ maxHeight: 450, maxWidth: 600, overflow: "auto" }}
    >
      <Table stickyHeader sx={{ minWidth: 600 }} aria-label="matches min table">
        <TableHead>
          <TableRow>
            <StyledTableCellComp align="center">
              <Tooltip title="Adicionar Composição">
                <IconButton color="primary">
                  <SaveItemIcon />
                </IconButton>
              </Tooltip>
            </StyledTableCellComp>
            <StyledTableCellComp>
              Name <CompsIcon />
            </StyledTableCellComp>
            <StyledTableCellComp>
              Traits
              <AddTraitIcon />
            </StyledTableCellComp>
            <StyledTableCellComp>
              Style
              <HomeIcon />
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
