import { useEffect, useState } from "react";
import { usePatches } from "../shared/hooks/usePatches";
import { useMatches } from "../shared/hooks/useMatches";
import { Grid } from "@mui/material";
import MatchFullTable from "../shared/components/MatchFullTable";
import StatsMatchPatch from "../shared/components/StatsMatchPatch";
import RecentPlacements from "../shared/components/RecentPlacements";
import PlacementChart from "../shared/components/PlacementChart";

export default function CompDetailsPage() {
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
        <MatchFullTable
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
        <PlacementChart placements={placements} />
      </Grid>
    </Grid>
  );
}
