import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";
import {
  Close,
  FileDownloadOutlined,
  PrintOutlined,
} from "@mui/icons-material";
import {
  buildConstanciaHtmlForTramite,
  descargarTramitePdfOficial,
  openPrintConstanciaWindow,
} from "../services/tramitesService";
import {
  ESTATUS_TRAMITE_META,
  formatNombreCompleto,
} from "../types/tramites.types";

/**
 * Visor modal de la Constancia Oficial en formato Hoja Carta con opciones
 * para Imprimir y Descargar PDF (`GET /api/v1/tramites/{id}/pdf`) — RF15, RF16.
 *
 * @param {{
 *   open: boolean,
 *   tramite: import('../types/tramites.types').Tramite | null,
 *   onClose: () => void
 * }} props
 */
export default function ConstanciaPdfModal({ open, tramite, onClose }) {
  const [previewState, setPreviewState] = useState({
    ready: false,
    html: "",
  });
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (!open || !tramite) return undefined;

    let active = true;
    buildConstanciaHtmlForTramite(tramite).then((renderedHtml) => {
      if (active) {
        setPreviewState({
          ready: true,
          html: renderedHtml,
        });
      }
    });

    return () => {
      active = false;
    };
  }, [open, tramite]);

  if (!tramite) return null;

  const loading = open && !previewState.ready;
  const autoridadNombre = tramite.autoridad_firmante
    ? formatNombreCompleto(tramite.autoridad_firmante.persona)
    : "C. Secretario Municipal";
  const autoridadCargo =
    tramite.autoridad_firmante?.cargo || "Secretaría Municipal";

  const handlePrint = async () => {
    try {
      await openPrintConstanciaWindow(tramite);
    } catch (err) {
      Swal.fire({
        icon: "warning",
        title: "Ventana bloqueada",
        text: err?.message,
        confirmButtonColor: "#4E38A4",
      });
    }
  };

  const handleDownloadPdf = async () => {
    setDownloading(true);
    try {
      await descargarTramitePdfOficial(tramite);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "No fue posible descargar el PDF",
        text: err?.message || "Verifica la conexión con el servidor.",
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setDownloading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      slotProps={{
        paper: {
          sx: {
            m: { xs: 1.5, sm: 3 },
            width: { xs: "calc(100% - 24px)", sm: "calc(100% - 48px)" },
            borderRadius: 3.5,
            border: "1px solid #E5E7EB",
            backgroundColor: "#F5F6FA",
          },
        },
      }}
    >
      <DialogTitle
        sx={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E5E7EB",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 1,
          py: 2,
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: "1.1rem", color: "#111827" }}>
            Vista previa de Constancia Oficial (Hoja Carta)
          </Typography>
          <Typography sx={{ fontSize: "0.82rem", color: "#6B7280" }}>
            Folio <strong>{tramite.folio}</strong> · {tramite.tipo_tramite?.nombre}
          </Typography>
        </Box>

        <IconButton onClick={onClose} size="small" aria-label="Cerrar vista previa">
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: { xs: 1.5, sm: 3 } }}>
        {loading ? (
          <Box sx={{ py: 8, textAlign: "center" }}>
            <CircularProgress sx={{ color: "#4E38A4" }} />
            <Typography sx={{ mt: 1.5, color: "#6B7280" }}>
              Generando documento oficial...
            </Typography>
          </Box>
        ) : (
          /* SIMULACIÓN DE HOJA CARTA INSTITUCIONAL */
          <Paper
            elevation={0}
            sx={{
              maxWidth: 760,
              mx: "auto",
              backgroundColor: "#FFFFFF",
              border: "1px solid #D1D5DB",
              boxShadow: "0 12px 28px rgba(17, 24, 39, 0.08)",
              p: { xs: 2.5, sm: 5, md: 6 },
              fontFamily: '"Georgia", "Times New Roman", serif',
              color: "#111827",
            }}
          >
            {/* MEMBRETE MUNICIPAL */}
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
                flexDirection: { xs: "column", sm: "row" },
                gap: 1.5,
                pb: 2,
                mb: 3.5,
                borderBottom: "3px double #4E38A4",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontFamily: "inherit",
                    fontWeight: 800,
                    fontSize: { xs: "0.92rem", sm: "1.02rem" },
                    letterSpacing: "0.6px",
                    textTransform: "uppercase",
                    color: "#111827",
                  }}
                >
                  H. Ayuntamiento Constitucional de Heroica Ciudad de Tlaxiaco
                </Typography>
                <Typography
                  sx={{
                    mt: 0.4,
                    fontSize: "0.76rem",
                    color: "#4B5563",
                    fontFamily: '"Segoe UI", sans-serif',
                  }}
                >
                  Distrito XVI Tlaxiaco, Región Mixteca, Estado de Oaxaca ·
                  Administración 2025–2027
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 1.25,
                  py: 0.6,
                  border: "1px solid #4E38A4",
                  borderRadius: 1.5,
                  color: "#4E38A4",
                  fontFamily: '"Segoe UI", sans-serif',
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                Secretaría Municipal
              </Box>
            </Box>

            {/* CUERPO INTERPOLADO DE LA PLANTILLA */}
            <Box
              sx={{
                fontSize: { xs: "0.9rem", sm: "0.96rem" },
                lineHeight: 1.8,
                "& p": { mb: 2 },
              }}
              dangerouslySetInnerHTML={{ __html: previewState.html }}
            />

            {/* BLOQUE DE FIRMA DE LA AUTORIDAD */}
            <Box sx={{ mt: 7, textAlign: "center" }}>
              <Typography
                sx={{
                  fontFamily: "inherit",
                  fontWeight: 700,
                  fontSize: "0.86rem",
                  letterSpacing: "1.8px",
                }}
              >
                ATENTAMENTE
              </Typography>
              <Typography
                sx={{
                  fontFamily: "inherit",
                  fontSize: "0.76rem",
                  color: "#374151",
                  mb: 6,
                }}
              >
                &ldquo;EL RESPETO AL DERECHO AJENO ES LA PAZ&rdquo;
              </Typography>

              <Box
                sx={{
                  width: { xs: "100%", sm: 280 },
                  maxWidth: 280,
                  mx: "auto",
                  borderTop: "1px solid #111827",
                  pt: 1,
                }}
              >
                <Typography
                  sx={{ fontFamily: "inherit", fontWeight: 700, fontSize: "0.92rem" }}
                >
                  {autoridadNombre}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "inherit",
                    fontSize: "0.82rem",
                    color: "#4B5563",
                  }}
                >
                  {autoridadCargo}
                </Typography>
              </Box>
            </Box>

            {/* PIE DE CONTROL */}
            <Box
              sx={{
                mt: 5,
                pt: 1.5,
                borderTop: "1px solid #E5E7EB",
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
                fontFamily: '"Segoe UI", sans-serif',
                fontSize: "0.74rem",
                color: "#6B7280",
              }}
            >
              <span>Folio Oficial: {tramite.folio}</span>
              <span>Padrón: {tramite.habitante?.numero_padron || "N/A"}</span>
              <span>
                Estatus: {ESTATUS_TRAMITE_META[tramite.estatus]?.label || tramite.estatus}
              </span>
            </Box>
          </Paper>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          backgroundColor: "#FFFFFF",
          borderTop: "1px solid #E5E7EB",
          px: { xs: 2, sm: 3 },
          py: 2,
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          sx={{
            color: "#4B5563",
            textTransform: "none",
            fontWeight: 700,
          }}
        >
          Cerrar
        </Button>

        <Button
          variant="outlined"
          startIcon={<PrintOutlined />}
          onClick={handlePrint}
          sx={{
            borderColor: "#4E38A4",
            color: "#4E38A4",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2.5,
            "&:hover": {
              borderColor: "#3F2C88",
              backgroundColor: "#F4F1FC",
            },
          }}
        >
          Imprimir
        </Button>

        <Button
          variant="contained"
          startIcon={<FileDownloadOutlined />}
          disabled={downloading}
          onClick={handleDownloadPdf}
          sx={{
            bgcolor: "#4E38A4",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2.5,
            px: 2.5,
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#3F2C88",
              boxShadow: "none",
            },
          }}
        >
          {downloading ? "Generando PDF..." : "Descargar PDF"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
