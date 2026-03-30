import { Box, Typography } from "@mui/material";
import { usePlacementRecent } from "../hooks/usePlacementRecent";
import { PlacementIconRow } from "./tablesComponents/PlacementIconRow";

export default function RecentPlacements() {
  const { placements, loading, error } = usePlacementRecent();

  if (loading) return <p>Carregando...</p>;
  if (error) return <p>{error}</p>;

  const safePlacements = placements || [];

  return (
    <Box>
      <Typography variant="h6">Last 20 Matches</Typography>
      <Box display="flex" flexWrap="wrap" gap={1} p={2}>
        {safePlacements.map((placement, index) => (
          <Box
            key={index}
            display="flex"
            alignItems="center"
            justifyContent="center"
            borderRadius={2}
            px={1}
            py={1}
          >
            <PlacementIconRow value={placement} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}
