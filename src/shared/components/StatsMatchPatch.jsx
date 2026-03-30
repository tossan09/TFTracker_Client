import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress } from "@mui/material";
import { useStats } from "../hooks/useStats";

const StatRow = ({ label, value }) => (
  <Box display="flex" justifyContent="space-between" p="6px 10px">
    <Typography variant="body2" fontWeight="bold">
      {label}
    </Typography>
    <Typography variant="body2">{value}</Typography>
  </Box>
);

export default function StatsMatchPatch({ selectedPatch }) {
  const { stats , loading } = useStats([])

  if (loading) return <CircularProgress />;
  if (!stats.length || !selectedPatch) return null;

  const patch = stats.find((p) => p.patchNumber === selectedPatch);
  if (!patch) return null;

  return (
    <Box
      bgcolor="background.paper"
      borderRadius={2}
      boxShadow={2}
      width="100%"
      minHeight={280}
      p={2}
    >
      <Typography variant="h6" sx={{ textAlign: "center"}}>Patch {patch.patchNumber}</Typography>
      <StatRow label="AVG Placement" value={patch.avgPlacement} />
      <StatRow label="Winrate (%)" value={patch.winratePercent} />
      <StatRow label="Top 4 Rate (%)" value={patch.top4RatePercent} />
      <StatRow label="Bot 8 Rate (%)" value={patch.bot8RatePercent} />
      <StatRow label="Avg Consistency" value={patch.avgConsistency} />
      <StatRow label="Total Matches" value={patch.totalMatches} />
    </Box>
  );
}
