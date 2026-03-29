import { useStatsComp } from "../hooks/useStatsComp";
import { Box, Typography, CircularProgress } from "@mui/material";

const StatRow = ({ label, value }) => (
  <Box display="flex" justifyContent="space-between" p="6px 10px">
    <Typography variant="body2" fontWeight="bold">
      {label}
    </Typography>
    <Typography variant="body2">{value}</Typography>
  </Box>
);

export default function StatsCompPatch({ selectedComp, selectedPatch }) {
  const { stats, loading } = useStatsComp(
    selectedComp && selectedPatch ? selectedComp : null,
    selectedComp && selectedPatch ? selectedPatch : null,
  );

  if (!selectedComp) {
    return (
      <Box
        bgcolor="background.paper"
        border="1px solid #ccc"
        borderRadius={2}
        boxShadow={2}
        width="100%"
        p={2}
      >
        <Typography variant="h6">No comp selected</Typography>
        <Typography variant="body2">
          Please select a composition to view its statistics.
        </Typography>
      </Box>
    );
  }

  if (!selectedPatch) {
    return (
      <Box
        bgcolor="background.paper"
        border="1px solid #ccc"
        borderRadius={2}
        boxShadow={2}
        width="100%"
        p={2}
      >
        <Typography variant="h6">No patch selected</Typography>
        <Typography variant="body2">
          Please select a patch to view statistics for {selectedComp}.
        </Typography>
      </Box>
    );
  }

  if (loading) return <CircularProgress />;
  if (!stats.length) {
    return (
      <Box
        bgcolor="background.paper"
        border="1px solid #ccc"
        borderRadius={2}
        boxShadow={2}
        width="100%"
        p={2}
      >
        <Typography variant="h6">
          No stats available for {selectedComp} on patch {selectedPatch}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      bgcolor="background.paper"
      border="1px solid #ccc"
      borderRadius={1}
      width="100%"
      p={2}
    >
      <Typography variant="h6">Comp {stats[0].compName}</Typography>
      {stats.map((patchStats) => (
        <Box key={patchStats.patchNumber} mt={2}>
          <Typography variant="subtitle1">
            Patch {patchStats.patchNumber}
          </Typography>
          <StatRow label="AVG Placement" value={patchStats.avgPlacement} />
          <StatRow label="Winrate (%)" value={patchStats.winratePercent} />
          <StatRow label="Top 4 Rate (%)" value={patchStats.top4RatePercent} />
          <StatRow label="Bot 8 Rate (%)" value={patchStats.bot8RatePercent} />
          <StatRow
            label="Avg Consistency"
            value={patchStats.avgConsistency ?? "-"}
          />
          <StatRow label="Total Matches" value={patchStats.totalMatches} />
        </Box>
      ))}
    </Box>
  );
}
