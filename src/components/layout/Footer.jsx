import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        height: 60,

        px: 4,

        display: "flex",

        alignItems: "center",

        justifyContent: "space-between",

        backgroundColor: "#FFFFFF",

        borderTop: "1px solid #E5E7EB",
      }}
    >
      {/* IZQUIERDA */}
      <Typography
        sx={{
          fontSize: ".85rem",
          color: "#6B7280",
        }}
      >
        © 2026 ERP Municipal
      </Typography>

      {/* CENTRO */}
      <Typography
        sx={{
          fontSize: ".85rem",
          color: "#9CA3AF",
        }}
      >
        Heroica Ciudad de Tlaxiaco
      </Typography>

      {/* DERECHA */}
      <Typography
        sx={{
          fontSize: ".85rem",
          fontWeight: 600,
          color: "#4E38A4",
        }}
      >
        Versión 1.0.0
      </Typography>
    </Box>
  );
}