import { Box } from "@mui/material";
import CompMinTable from "../shared/components/CompMinTable";
import MatchPerCompTable from "../shared/components/MatchPerCompTable";
import { useState } from "react";

export default function CompPage() {
  const [selectedCompName, setSelectedCompName] = useState(null);

  return (
    <>
      <Box sx={{ display: "flex", gap: 1 }}>
        <CompMinTable setSelectedCompName={setSelectedCompName} />
        <MatchPerCompTable selectedCompName={selectedCompName} />
      </Box>
    </>
  );
}
