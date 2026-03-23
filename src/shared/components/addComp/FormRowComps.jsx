import { Box, Typography } from "@mui/material";

export default function FormRowComps({ label, children }) {
  return (
    <Box display="flex" alignItems="center" mb={2}>
      <Typography sx={{ mr: 2, flexShrink: 0, width: 120 }}>{label}</Typography>
      {children}
    </Box>
  );
}
