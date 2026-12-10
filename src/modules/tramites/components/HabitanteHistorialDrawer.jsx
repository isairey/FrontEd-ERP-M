import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  Drawer,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";
import {
  Close,
  HistoryOutlined,
  OpenInNewOutlined,
  PersonOutlined,
} from "@mui/icons-material";
import EstatusBadge from "./EstatusBadge";
import { getHistorialTramitesHabitante } from "../services/tramitesService";
import {
  formatCurrencyMXN,
  formatNombreCompleto,
} from "../types/tramites.types";

/**
 * Panel lateral deslizable con el historial completo de trámites de un habitante (RF24).
 *
 * @param {{
 *   open: boolean,
 *   habitante: import('../types/tramites.types').Habitante | null,
 *   currentTramiteId?: number,
 *   onClose: () => void
 * }} props
 */
export default function HabitanteHistorialDrawer({
  open,
  habitante,
  currentTramiteId,
  onClose,
}) {
  const navigate = useNavigate();
  const [state, setState] = useState({
    loadedKey: null,
    items: [],
    error: "",
  });

  const targetKey = open && habitante?.id ? String(habitante.id) : null;

  useEffect(() => {
    if (!targetKey) return undefined;

    let active = true;
    getHistorialTramitesHabitante(targetKey)
      .then((list) => {
        if (!active) return;
        setState({
          loadedKey: targetKey,
          items: list,
          error: "",
        });
      })
      .catch((err) => {
        if (!active) return;
        setState({
          loadedKey: targetKey,
          items: [],
          error: err?.message || "No fue posible consultar el historial del habitante.",
        });
      });

    return () => {
      active = false;
    };
  }, [targetKey]);

  const loading = Boolean(targetKey) && state.loadedKey !== targetKey;
  const tramites = state.loadedKey === targetKey ? state.items : [];
  const completadosCount = tramites.filter((t) => t.estatus === "COMPLETADO").length;

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: { xs: "100%", sm: 460 },
            backgroundColor: "#F5F6FA",
            display: "flex",
            flexDirection: "column",
          },
        },
      }}
    >
      {/* CABECERA DEL DRAWER */}
      <Box
        sx={{
          p: 2.5,
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E5E7EB",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 1.5,
        }}
      >
        <Box sx={{ display: "flex", gap: 1.5, alignItems: "center", minWidth: 0 }}>
          <Avatar
            sx={{
              bgcolor: "#F4F1FC",
              color: "#4E38A4",
              width: 44,
              height: 44,
              borderRadius: 2.5,
            }}
          >
            <PersonOutlined />
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontWeight: 800,
                fontSize: "1.05rem",
                color: "#111827",
                lineHeight: 1.2,
              }}
            >
              Historial del Habitante
            </Typography>
            <Typography
              noWrap
              sx={{ mt: 0.3, fontSize: "0.84rem", color: "#4E38A4", fontWeight: 700 }}
            >
              {formatNombreCompleto(habitante?.persona)}
            </Typography>
          </Box>
        </Box>

        <IconButton onClick={onClose} size="small" aria-label="Cerrar historial">
          <Close />
        </IconButton>
      </Box>

      {/* FICHA RESUMEN PADRÓN */}
      {habitante && (
        <Box
          sx={{
            px: 2.5,
            py: 2,
            backgroundColor: "#FFFFFF",
            borderBottom: "1px solid #E5E7EB",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              mb: 1.25,
            }}
          >
            <Chip
              size="small"
              label={habitante.numero_padron}
              sx={{
                bgcolor: "#F4F1FC",
                color: "#4E38A4",
                fontWeight: 700,
                fontSize: "0.75rem",
              }}
            />
            <Chip
              size="small"
              label={habitante.persona?.curp || "SIN CURP"}
              sx={{
                bgcolor: "#F3F4F6",
                color: "#374151",
                fontFamily: "monospace",
                fontWeight: 600,
                fontSize: "0.74rem",
              }}
            />
            <Chip
              size="small"
              label={
                habitante.sujeto_obligaciones
                  ? "Sujeto a obligaciones"
                  : "Exento obligaciones"
              }
              sx={{
                bgcolor: habitante.sujeto_obligaciones ? "#ECFDF5" : "#F3F4F6",
                color: habitante.sujeto_obligaciones ? "#047857" : "#4B5563",
                fontWeight: 700,
                fontSize: "0.73rem",
              }}
            />
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "0.8rem",
              color: "#6B7280",
            }}
          >
            <span>
              Total solicitudes: <strong style={{ color: "#111827" }}>{tramites.length}</strong>
            </span>
            <span>
              Expedidas: <strong style={{ color: "#047857" }}>{completadosCount}</strong>
            </span>
          </Box>
        </Box>
      )}

      {/* CONTENIDO SCROLLABLE */}
      <Box sx={{ p: 2.5, flex: 1, overflowY: "auto" }}>
        {state.error && (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2.5 }}>
            {state.error}
          </Alert>
        )}

        {loading ? (
          <Box sx={{ py: 6, textAlign: "center" }}>
            <CircularProgress size={28} sx={{ color: "#4E38A4" }} />
            <Typography sx={{ mt: 1.5, fontSize: "0.88rem", color: "#6B7280" }}>
              Cargando trámites previos del ciudadano...
            </Typography>
          </Box>
        ) : tramites.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 4,
              textAlign: "center",
              borderRadius: 3,
              border: "1px dashed #CBD5E1",
            }}
          >
            <HistoryOutlined sx={{ fontSize: 36, color: "#9CA3AF", mb: 1 }} />
            <Typography sx={{ fontWeight: 700, color: "#111827" }}>
              Sin antecedentes registrados
            </Typography>
            <Typography sx={{ mt: 0.5, fontSize: "0.84rem", color: "#6B7280" }}>
              Este habitante no cuenta con otros trámites en el padrón.
            </Typography>
          </Paper>
        ) : (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}>
            {tramites.map((item) => {
              const isCurrent = Number(item.id) === Number(currentTramiteId);
              return (
                <Paper
                  key={item.id}
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "#FFFFFF",
                    border: isCurrent
                      ? "2px solid #4E38A4"
                      : "1px solid #E5E7EB",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 1,
                      mb: 0.75,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                      <Typography
                        sx={{
                          fontWeight: 800,
                          fontSize: "0.9rem",
                          color: "#4E38A4",
                        }}
                      >
                        {item.folio}
                      </Typography>
                      {isCurrent && (
                        <Chip
                          size="small"
                          label="Expediente actual"
                          sx={{
                            height: 20,
                            fontSize: "0.68rem",
                            fontWeight: 700,
                            bgcolor: "#F4F1FC",
                            color: "#4E38A4",
                          }}
                        />
                      )}
                    </Box>

                    <EstatusBadge estatus={item.estatus} size="small" />
                  </Box>

                  <Typography
                    sx={{ fontWeight: 700, fontSize: "0.88rem", color: "#111827" }}
                  >
                    {item.tipo_tramite?.nombre || "Trámite municipal"}
                  </Typography>

                  {item.datos_capturados?.uso_constancia && (
                    <Typography
                      sx={{ mt: 0.4, fontSize: "0.8rem", color: "#6B7280" }}
                    >
                      Motivo: {item.datos_capturados.uso_constancia}
                    </Typography>
                  )}

                  <Divider sx={{ my: 1.25 }} />

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: 1,
                    }}
                  >
                    <Typography sx={{ fontSize: "0.76rem", color: "#6B7280" }}>
                      {dayjs(item.fecha_solicitud).format("DD/MM/YYYY")} ·{" "}
                      {item.exento_pago
                        ? "Exento"
                        : formatCurrencyMXN(item.monto_aplicado)}
                    </Typography>

                    {!isCurrent && (
                      <Button
                        size="small"
                        endIcon={<OpenInNewOutlined sx={{ fontSize: 15 }} />}
                        onClick={() => {
                          onClose();
                          navigate(`/tramites/${item.id}`);
                        }}
                        sx={{
                          color: "#4E38A4",
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.78rem",
                          py: 0.25,
                        }}
                      >
                        Abrir expediente
                      </Button>
                    )}
                  </Box>
                </Paper>
              );
            })}
          </Box>
        )}
      </Box>
    </Drawer>
  );
}
