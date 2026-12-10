import dayjs from "dayjs";
import { Box, Chip, Paper, Typography } from "@mui/material";
import { ArrowForward, HistoryOutlined, PersonOutlined } from "@mui/icons-material";
import EstatusBadge from "./EstatusBadge";
import {
  ESTATUS_TRAMITE_META,
  formatNombreCompleto,
} from "../types/tramites.types";

/**
 * Línea de tiempo visual cronológica del historial de estados (`tramite_historial_estados`) — RF19, RF23.
 * Muestra estatus anterior -> nuevo, fecha/hora, nombre completo del usuario (`usuario.persona`) y motivo.
 *
 * @param {{ historial: import('../types/tramites.types').TramiteHistorialEstado[] }} props
 */
export default function HistorialTimeline({ historial = [] }) {
  if (!historial.length) {
    return (
      <Box sx={{ py: 3, textAlign: "center" }}>
        <Typography sx={{ color: "#6B7280", fontSize: "0.9rem" }}>
          Aún no existen movimientos registrados en la bitácora de este trámite.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ position: "relative", pl: { xs: 2.5, sm: 3.5 } }}>
      {/* LÍNEA VERTICAL CONECTORA */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: 9, sm: 13 },
          top: 12,
          bottom: 12,
          width: "2px",
          backgroundColor: "#E5DFF8",
        }}
      />

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}>
        {historial.map((item, idx) => {
          const isLatest = idx === historial.length - 1;
          const metaNuevo = ESTATUS_TRAMITE_META[item.estatus_nuevo];
          const nombreUsuario = item.usuario?.persona
            ? formatNombreCompleto(item.usuario.persona)
            : `Operador #${item.usuario_id}`;
          const cargo = item.usuario?.cargo || "";

          return (
            <Box key={item.id || idx} sx={{ position: "relative" }}>
              {/* NODO CIRCULAR */}
              <Box
                sx={{
                  position: "absolute",
                  left: { xs: -20, sm: -24 },
                  top: 14,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: isLatest
                    ? metaNuevo?.dot || "#4E38A4"
                    : "#FFFFFF",
                  border: `3px solid ${metaNuevo?.dot || "#4E38A4"}`,
                  boxShadow: "0 0 0 3px #FFFFFF",
                }}
              />

              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2, sm: 2.25 },
                  borderRadius: 3,
                  backgroundColor: isLatest ? "#FAFAFE" : "#FFFFFF",
                  border: isLatest
                    ? "1px solid #D8CEFA"
                    : "1px solid #E5E7EB",
                }}
              >
                {/* FILA SUPERIOR: TRANSICIÓN DE ESTATUS + FECHA */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 1,
                    mb: 1.25,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 0.75,
                    }}
                  >
                    {item.estatus_anterior ? (
                      <>
                        <EstatusBadge estatus={item.estatus_anterior} size="small" />
                        <ArrowForward sx={{ fontSize: 16, color: "#9CA3AF" }} />
                        <EstatusBadge estatus={item.estatus_nuevo} size="small" />
                      </>
                    ) : (
                      <>
                        <Chip
                          size="small"
                          label="Registro inicial"
                          sx={{
                            height: 25,
                            fontSize: "0.75rem",
                            fontWeight: 700,
                            bgcolor: "#F3F4F6",
                            color: "#4B5563",
                          }}
                        />
                        <ArrowForward sx={{ fontSize: 16, color: "#9CA3AF" }} />
                        <EstatusBadge estatus={item.estatus_nuevo} size="small" />
                      </>
                    )}
                  </Box>

                  <Box
                    sx={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 0.5,
                      color: "#6B7280",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                    }}
                  >
                    <HistoryOutlined sx={{ fontSize: 15 }} />
                    <span>{dayjs(item.created_at).format("DD/MM/YYYY · HH:mm [hrs]")}</span>
                  </Box>
                </Box>

                {/* MOTIVO / OBSERVACIÓN */}
                {item.motivo && (
                  <Typography
                    sx={{
                      fontSize: "0.88rem",
                      color: "#1F2937",
                      lineHeight: 1.55,
                      mb: 1.25,
                    }}
                  >
                    {item.motivo}
                  </Typography>
                )}

                {/* USUARIO RESPONSABLE */}
                <Box
                  sx={{
                    pt: 1,
                    borderTop: "1px dashed #E5E7EB",
                    display: "flex",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 0.75,
                    color: "#6B7280",
                    fontSize: "0.78rem",
                  }}
                >
                  <PersonOutlined sx={{ fontSize: 16, color: "#4E38A4" }} />
                  <Typography
                    component="span"
                    sx={{ fontWeight: 700, fontSize: "0.79rem", color: "#374151" }}
                  >
                    {nombreUsuario}
                  </Typography>
                  {cargo && (
                    <Typography component="span" sx={{ fontSize: "0.76rem", color: "#6B7280" }}>
                      · {cargo}
                    </Typography>
                  )}
                </Box>
              </Paper>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
