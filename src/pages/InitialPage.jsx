import { useEffect, useState } from "react";
import { usePatches } from "../shared/hooks/usePatches";
import { Grid } from "@mui/material";
import MatchMinTable from "../shared/components/MatchMinTable";
import StatsMatchPatch from "../shared/components/StatsMatchPatch";

export default function InitialPage() {
  const [selectedPatch, setSelectedPatch] = useState("");
  const { patchNumber } = usePatches();

  useEffect(() => {
    setSelectedPatch(patchNumber);
  }, [patchNumber]);

  return (
    <Grid container spacing={2}>
      <Grid size={12}>
        <MatchMinTable
          onPatchChange={(value) => setSelectedPatch(String(value))}
        />
      </Grid>
      <Grid size={6}>
        <StatsMatchPatch selectedPatch={selectedPatch} />
      </Grid>
    </Grid>
  );
}
