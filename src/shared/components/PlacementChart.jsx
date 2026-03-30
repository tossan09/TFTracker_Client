import { Box, Typography } from "@mui/material";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const getColor = (placement) => {
  switch (placement) {
    case 1:
      return "#CBB46C";
    case 2:
      return "#A9A9A9";
    case 3:
      return "#7D6443";
    case 4:
      return "#A9A9A9";
    case 5:
    case 6:
    case 7:
    case 8:
      return "#494D4F";
    default:
      return "#8884d8";
  }
};

export default function PlacementChart({ placements }) {
  const counts = Array.from({ length: 8 }, (_, i) => ({
    placement: i + 1,
    count: placements.filter((p) => p === i + 1).length,
  }));

  return (
    <div>
      <Box
        bgcolor="background.paper"
        borderRadius={2}
        boxShadow={2}
        width="100%"
        minHeight={280}
        p={2}
      >
        <Typography variant="h6" sx={{ textAlign: "center" }}>
          Placement Frequency
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={counts}>
            <XAxis dataKey="placement" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count">
              {counts.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={getColor(entry.placement)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Box>
    </div>
  );
}
