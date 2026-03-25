import { useState } from "react";
import {
  Select,
  MenuItem,
  DialogContent,
  Dialog,
  DialogTitle,
  DialogActions,
  Button,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import {
  GoldIconHead,
  GoldIconRow,
  HpIconHead,
  XpIconHead,
  XpIconRow,
  BoolTrueIcon,
  PlacementIcon,
  BoolFalseIcon,
  CommentIcon,
  CompIcon,
} from "./tablesComponents/styledIcons";
import { HpIconRow } from "./tablesComponents/HpIconRow";
import { PlacementIconRow } from "./tablesComponents/PlacementIconRow";
import {
  StyledTableRowComp,
  StyledTableCellComp,
} from "./tablesComponents/styledTables";
// import { usePatches } from "../hooks/usePatches";
import { useMatchesByComp } from "../hooks/useMatchesByComp";
import { usePatchesBySet } from "../hooks/usePatchesBySet";
import { Link } from "react-router-dom";

export default function MatchPerCompTable({ selectedCompName, selectedSetId }) {
  const { patches, patchNumber, setPatchNumber } =
    usePatchesBySet(selectedSetId);
  const matches = useMatchesByComp(selectedCompName, patchNumber) || [];
  const [openComment, setOpenComment] = useState(null);

  // if (!selectedCompName) {
  //   return <p>Selecione um comp na tabela ao lado.</p>;
  // }

  return (
    <>
      <TableContainer
        component={Paper}
        sx={{ maxHeight: "100vh", maxWidth: "100vw", overflow: "auto" }}
      >
        <Table
          size="small"
          sx={{ minWidth: 900 }}
          aria-label="matches full table"
        >
          <TableHead>
            <TableRow>
              <StyledTableCellComp align="center">
                <Select
                  value={patchNumber}
                  onChange={(e) => setPatchNumber(e.target.value)}
                  size="small"
                  displayEmpty
                  renderValue={() => "Patch"}
                  sx={{ color: "black", bgcolor: "white" }}
                >
                  <MenuItem value="all">All</MenuItem>
                  {Array.isArray(patches) &&
                    patches.map((p) => (
                      <MenuItem key={p.id} value={p.patch_number}>
                        {p.patch_number}
                      </MenuItem>
                    ))}
                </Select>
              </StyledTableCellComp>
              <StyledTableCellComp>
                <Link
                  to="/Comps"
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  Comp <CompIcon />
                </Link>
              </StyledTableCellComp>
              <StyledTableCellComp>
                Plc <PlacementIcon />
              </StyledTableCellComp>
              <StyledTableCellComp>
                Lvl <XpIconHead />
              </StyledTableCellComp>
              <StyledTableCellComp>
                G3-2 <GoldIconHead />
              </StyledTableCellComp>
              <StyledTableCellComp>
                G4-1 <GoldIconHead />
              </StyledTableCellComp>
              <StyledTableCellComp>
                HP3-2 <HpIconHead />
              </StyledTableCellComp>
              <StyledTableCellComp>Fcd</StyledTableCellComp>
              <StyledTableCellComp>Ctd</StyledTableCellComp>
              <StyledTableCellComp>
                Comment <CommentIcon />
              </StyledTableCellComp>
            </TableRow>
          </TableHead>

          <TableBody>
            {Array.isArray(matches) && matches.length > 0 ? (
              matches.map((m) => (
                <StyledTableRowComp key={m.id}>
                  <StyledTableCellComp>{m.patchnumber}</StyledTableCellComp>
                  <StyledTableCellComp>{m.compname}</StyledTableCellComp>
                  <StyledTableCellComp>
                    <PlacementIconRow value={m.placement} />
                  </StyledTableCellComp>
                  <StyledTableCellComp>
                    {m.finallevel} <XpIconRow />
                  </StyledTableCellComp>
                  <StyledTableCellComp>
                    {m.goldstage32} <GoldIconRow />
                  </StyledTableCellComp>
                  <StyledTableCellComp>
                    {m.goldstage41} <GoldIconRow />
                  </StyledTableCellComp>
                  <StyledTableCellComp>
                    {m.hpstage32} <HpIconRow value={m.hpstage32} />
                  </StyledTableCellComp>
                  <StyledTableCellComp>
                    {m.forced ? <BoolTrueIcon /> : <BoolFalseIcon />}
                  </StyledTableCellComp>
                  <StyledTableCellComp>
                    {m.contested ? <BoolTrueIcon /> : <BoolFalseIcon />}
                  </StyledTableCellComp>
                  <StyledTableCellComp>
                    {m.comment && m.comment.length > 30 ? (
                      <>
                        {m.comment.slice(0, 20)}...
                        <Button
                          size="small"
                          onClick={() => setOpenComment(m.comment)}
                        >
                          Ver mais
                        </Button>
                      </>
                    ) : (
                      m.comment
                    )}
                  </StyledTableCellComp>
                </StyledTableRowComp>
              ))
            ) : (
              <StyledTableRowComp>
                <StyledTableCellComp colSpan={10} align="center" sx={{height: 200}}>
                  No matches available for this comp
                </StyledTableCellComp>
              </StyledTableRowComp>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={!!openComment} onClose={() => setOpenComment(null)}>
        <DialogTitle>Full Comment</DialogTitle>
        <DialogContent>
          <p style={{ whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            {openComment}
          </p>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenComment(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
