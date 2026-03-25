import { Box } from "@mui/material";
import CompMinTable from "../shared/components/CompMinTable";
import MatchPerCompTable from "../shared/components/MatchPerCompTable";
import { useState } from "react";

export default function CompPage() {
  const [selectedCompName, setSelectedCompName] = useState(null);
  const [selectedSetId, setSelectedSetId] = useState(null);

  const handleSelectComp = (comp) => {
    setSelectedCompName(comp.name);
    setSelectedSetId(comp.setId);
  };

  return (
    <>
      <Box sx={{ display: "flex", gap: 1 }}>
        <CompMinTable onSelectComp={handleSelectComp} />
        <MatchPerCompTable
          selectedCompName={selectedCompName}
          selectedSetId={selectedSetId}
        />
      </Box>
    </>
  );
}
