import { Box } from "@mui/material";
import CompMinTable from "../shared/components/CompMinTable";
import MatchPerCompTable from "../shared/components/MatchPerCompTable";

export default function CompPage() {
  return (
    <Box sx={{ display: "flex", gap: 1 }}>
      <CompMinTable />
      <MatchPerCompTable />
    </Box>
  )
}
