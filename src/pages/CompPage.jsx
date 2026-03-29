import { Box, Grid } from "@mui/material";
import CompMinTable from "../shared/components/CompMinTable";
import MatchPerCompTable from "../shared/components/MatchPerCompTable";
import { useState } from "react";
import StatsCompPatch from "../shared/components/StatsCompPatch";

export default function CompPage() {
  const [selectedCompName, setSelectedCompName] = useState(null);
  const [selectedSetId, setSelectedSetId] = useState(null);
  const [selectedPatchNumber, setSelectedPatchNumber] = useState(null);

  const handleSelectComp = (comp) => {
    setSelectedCompName(comp.name);
    setSelectedSetId(comp.setId);
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={6}>
          <CompMinTable onSelectComp={handleSelectComp} />
        </Grid>
        <Grid size={6}>
          <StatsCompPatch
            selectedComp={selectedCompName}
            selectedPatch={selectedPatchNumber}
          />
        </Grid>
        <Grid size={12}>
          <MatchPerCompTable
            selectedCompName={selectedCompName}
            selectedSetId={selectedSetId}
            onPatchChange={setSelectedPatchNumber}
          />
        </Grid>
      </Grid>
    </>
  );
}
