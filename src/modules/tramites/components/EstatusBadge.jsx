import { Box, Chip } from "@mui/material";
import { ESTATUS_TRAMITE_META } from "../types/tramites.types";

/**
 * Badge institucional homologado para los 6 estatus de `tramites`.
 * @param {{ estatus: import('../types/tramites.types').EstatusTramite, size?: 'small' | 'medium' }} props
 */
export default function EstatusBadge({ estatus, size = "small" }) {
  const meta = ESTATUS_TRAMITE_META[estatus] || {
    label: estatus || "Desconocido",
    bg: "#F3F4F6",
    color: "#374151",
    border: "#E5E7EB",
    dot: "#6B7280",
  };

  return (
    <Chip
      size={size}
      label={
        <Box sx={{ display: "inline-flex", alignItems: "center", gap: 0.8 }}>
          <Box
            component="span"
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              backgroundColor: meta.dot,
              flexShrink: 0,
            }}
          />
          <span>{meta.label}</span>
        </Box>
      }
      sx={{
        backgroundColor: meta.bg,
        color: meta.color,
        border: `1px solid ${meta.border}`,
        fontWeight: 700,
        fontSize: size === "small" ? "0.77rem" : "0.84rem",
        borderRadius: "8px",
        height: size === "small" ? 26 : 30,
      }}
    />
  );
}
