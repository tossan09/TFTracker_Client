import { useEffect, useState } from "react";
import { usePatches } from "../shared/hooks/usePatches";
import { useMatches } from "../shared/hooks/useMatches";
import { Grid } from "@mui/material";
import MatchMinTable from "../shared/components/MatchMinTable";
import StatsMatchPatch from "../shared/components/StatsMatchPatch";
import PlacementChart from "../shared/components/PlacementChart";
import RecentPlacements from "../shared/components/RecentPlacements";

export default function InitialPage() {
  const [selectedPatch, setSelectedPatch] = useState("");
  const { patchNumber } = usePatches();
  const { matches } = useMatches(selectedPatch);

  useEffect(() => {
    setSelectedPatch(patchNumber);
  }, [patchNumber]);

  const placements = matches.map(m => m.placement);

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
      <Grid size={6}>
        <RecentPlacements selectedPatch={selectedPatch}/>
      </Grid>
      <Grid size={12}>
        <PlacementChart placements={placements}  />
      </Grid>
    </Grid>
  );
}
