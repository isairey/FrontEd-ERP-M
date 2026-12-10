import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Collapse,
  Divider,
  IconButton,
  Paper,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  AccountBalanceWalletOutlined,
  ArrowBack,
  AttachFileOutlined,
  CancelOutlined,
  CheckCircleOutlined,
  CloudUploadOutlined,
  DescriptionOutlined,
  GavelOutlined,
  HighlightOffOutlined,
  HistoryOutlined,
  ImageOutlined,
  OpenInNewOutlined,
  PersonOutlined,
  PictureAsPdfOutlined,
  PrintOutlined,
  RateReviewOutlined,
  ReceiptLongOutlined,
  VerifiedOutlined,
} from "@mui/icons-material";

import EstatusBadge from "../components/EstatusBadge";
import CambioEstatusModal from "../components/CambioEstatusModal";
import VincularPagoModal from "../components/VincularPagoModal";
import EvidenciasUploader from "../components/EvidenciasUploader";
import HistorialTimeline from "../components/HistorialTimeline";
import ConstanciaPdfModal from "../components/ConstanciaPdfModal";
import HabitanteHistorialDrawer from "../components/HabitanteHistorialDrawer";

import {
  actualizarPagoTramite,
  cambiarEstatusTramite,
  descargarTramitePdfOficial,
  getTramiteById,
  openEvidenciaPreview,
  uploadTramiteEvidencias,
} from "../services/tramitesService";
import {
  CAMPOS_CAPTURADOS_LABELS,
  ESTATUS_HABITANTE_META,
  ESTATUS_MOVIMIENTO_FINANCIERO_META,
  ESTATUS_TRAMITE_META,
  formatCurrencyMXN,
  formatFileSize,
  formatNombreCompleto,
  tienePagoPendiente,
} from "../types/tramites.types";

export default function TramiteDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [refreshTick, setRefreshTick] = useState(0);
  const [state, setState] = useState({
    loadedKey: null,
    tramite: null,
    error: "",
  });

  // Modales y paneles contextuales
  const [statusModal, setStatusModal] = useState({
    open: false,
    targetStatus: "",
  });
  const [submittingStatus, setSubmittingStatus] = useState(false);

  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [historialDrawerOpen, setHistorialDrawerOpen] = useState(false);
  const [pagoModalOpen, setPagoModalOpen] = useState(false);
  const [submittingPago, setSubmittingPago] = useState(false);

  // Subida adicional de evidencias desde el detalle (RF22)
  const [showUploader, setShowUploader] = useState(false);
  const [nuevasEvidencias, setNuevasEvidencias] = useState([]);
  const [uploadingEvidencias, setUploadingEvidencias] = useState(false);

  const requestKey = `${id}-${refreshTick}`;

  useEffect(() => {
    let active = true;
    getTramiteById(id)
      .then((data) => {
        if (!active) return;
        setState({
          loadedKey: requestKey,
          tramite: data,
          error: "",
        });
      })
      .catch((err) => {
        if (!active) return;
        setState({
          loadedKey: requestKey,
          tramite: null,
          error: err?.message || "No se pudo cargar el expediente del trámite.",
        });
      });

    return () => {
      active = false;
    };
  }, [id, requestKey]);

  const loading = state.loadedKey !== requestKey && !state.tramite;
  const tramite = state.tramite;

  const openStatusTransition = (targetStatus) => {
    setStatusModal({ open: true, targetStatus });
  };

  const handleConfirmCambioEstatus = async (tramiteId, payload) => {
    setSubmittingStatus(true);
    try {
      const updated = await cambiarEstatusTramite(tramiteId, payload);
      setState((prev) => ({ ...prev, tramite: updated }));
      setStatusModal({ open: false, targetStatus: "" });
      setRefreshTick((n) => n + 1);

      await Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: `Estado actualizado a ${
          ESTATUS_TRAMITE_META[updated.estatus]?.label || updated.estatus
        }`,
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "No fue posible cambiar el estatus",
        text: err?.message || "Inténtalo nuevamente.",
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setSubmittingStatus(false);
    }
  };

  const handleConfirmPago = async (tramiteId, payload) => {
    setSubmittingPago(true);
    try {
      const updated = await actualizarPagoTramite(tramiteId, payload);
      setState((prev) => ({ ...prev, tramite: updated }));
      setPagoModalOpen(false);
      setRefreshTick((n) => n + 1);

      await Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: payload.exento_pago
          ? "Exención de pago registrada en el expediente"
          : "Recibo de Caja vinculado correctamente",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "No se pudo actualizar el pago",
        text: err?.message || "Verifica la información e inténtalo de nuevo.",
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setSubmittingPago(false);
    }
  };

  const handleGuardarNuevasEvidencias = async () => {
    if (!tramite || nuevasEvidencias.length === 0) return;
    setUploadingEvidencias(true);
    try {
      const updated = await uploadTramiteEvidencias(tramite.id, nuevasEvidencias);
      setState((prev) => ({ ...prev, tramite: updated }));
      setNuevasEvidencias([]);
      setShowUploader(false);

      await Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Evidencias adjuntadas al expediente",
        showConfirmButton: false,
        timer: 2800,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error al subir archivos",
        text: err?.message,
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setUploadingEvidencias(false);
    }
  };

  if (loading) {
    return (
      <Paper
        elevation={0}
        sx={{
          p: 6,
          textAlign: "center",
          borderRadius: 4,
          border: "1px solid #E5E7EB",
        }}
      >
        <CircularProgress sx={{ color: "#4E38A4" }} />
        <Typography sx={{ mt: 2, color: "#6B7280" }}>
          Cargando expediente del trámite...
        </Typography>
      </Paper>
    );
  }

  if (state.error || !tramite) {
    return (
      <Box>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/tramites")}
          sx={{ mb: 2, color: "#4E38A4", textTransform: "none", fontWeight: 700 }}
        >
          Volver a la Bandeja de Trámites
        </Button>
        <Alert severity="error" sx={{ borderRadius: 3 }}>
          {state.error || "Trámite no encontrado."}
        </Alert>
      </Box>
    );
  }

  const transiciones = ESTATUS_TRAMITE_META[tramite.estatus]?.transiciones || [];
  const pagoPendiente = tienePagoPendiente(tramite);
  const expedienteAbierto = !["COMPLETADO", "RECHAZADO", "CANCELADO"].includes(
    tramite.estatus
  );
  const habitante = tramite.habitante;
  const estHabMeta =
    ESTATUS_HABITANTE_META[habitante?.estatus] || ESTATUS_HABITANTE_META.ACTIVO;
  const movMeta = tramite.movimiento_caja
    ? ESTATUS_MOVIMIENTO_FINANCIERO_META[tramite.movimiento_caja.estatus]
    : null;
  const datosEntries = Object.entries(tramite.datos_capturados || {});

  return (
    <Box sx={{ minWidth: 0 }}>
      {/* BOTÓN REGRESAR */}
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate("/tramites")}
        sx={{
          mb: 2,
          color: "#4E38A4",
          textTransform: "none",
          fontWeight: 700,
        }}
      >
        Volver a la Bandeja de Trámites
      </Button>

      {/* ENCABEZADO DEL EXPEDIENTE Y ACCIONES DE FLUJO (RF15, RF16, RF19, RF23) */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.25, md: 3 },
          mb: 3,
          borderRadius: 3.5,
          border: "1px solid #E5E7EB",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", lg: "center" },
            flexDirection: { xs: "column", lg: "row" },
            gap: 2.25,
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1.25,
                mb: 0.75,
              }}
            >
              <Typography
                sx={{
                  fontSize: { xs: "1.45rem", md: "1.85rem" },
                  fontWeight: 900,
                  color: "#4E38A4",
                  letterSpacing: "-0.6px",
                }}
              >
                {tramite.folio}
              </Typography>
              <EstatusBadge estatus={tramite.estatus} size="medium" />
            </Box>

            <Typography
              sx={{ fontWeight: 700, color: "#111827", fontSize: "1.05rem" }}
            >
              {tramite.tipo_tramite?.nombre || "Trámite Municipal"}
            </Typography>

            <Typography sx={{ mt: 0.4, color: "#6B7280", fontSize: "0.84rem" }}>
              Solicitado el{" "}
              <strong>
                {dayjs(tramite.fecha_solicitud).format("DD/MM/YYYY [a las] HH:mm [hrs]")}
              </strong>
              {tramite.usuario_registro?.persona && (
                <>
                  {" "}
                  · Capturado por{" "}
                  <strong>
                    {formatNombreCompleto(tramite.usuario_registro.persona)}
                  </strong>
                </>
              )}
            </Typography>
          </Box>

          {/* BOTONES CONTEXTUALES SEGÚN ESTATUS */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              gap: 1,
              width: { xs: "100%", lg: "auto" },
            }}
          >
            <Button
              variant="outlined"
              startIcon={<PictureAsPdfOutlined />}
              onClick={() => setPdfModalOpen(true)}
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
              Vista previa Constancia
            </Button>

            {!pagoPendiente &&
              (tramite.estatus === "AUTORIZADO" ||
                tramite.estatus === "COMPLETADO") && (
                <Button
                  variant="outlined"
                  startIcon={<PrintOutlined />}
                  onClick={() => descargarTramitePdfOficial(tramite)}
                  sx={{
                    borderColor: "#047857",
                    color: "#047857",
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 2.5,
                    "&:hover": {
                      borderColor: "#065F46",
                      backgroundColor: "#ECFDF5",
                    },
                  }}
                >
                  Descargar / Imprimir PDF
                </Button>
              )}

            {transiciones.includes("EN_REVISION") && (
              <Button
                variant="outlined"
                startIcon={<RateReviewOutlined />}
                onClick={() => openStatusTransition("EN_REVISION")}
                sx={{
                  borderColor: "#0284C7",
                  color: "#0369A1",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  "&:hover": { backgroundColor: "#E0F2FE" },
                }}
              >
                Pasar a Revisión
              </Button>
            )}

            {transiciones.includes("AUTORIZADO") && (
              <Button
                variant="contained"
                startIcon={<VerifiedOutlined />}
                onClick={() => openStatusTransition("AUTORIZADO")}
                sx={{
                  bgcolor: "#4E38A4",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  boxShadow: "none",
                  "&:hover": { bgcolor: "#3F2C88", boxShadow: "none" },
                }}
              >
                Autorizar
              </Button>
            )}

            {transiciones.includes("COMPLETADO") && (
              <Tooltip
                title={
                  pagoPendiente
                    ? "Bloqueado: primero vincula un recibo vigente de Caja o aplica una exención autorizada"
                    : "Finalizar trámite y habilitar constancia oficial"
                }
              >
                <span>
                  <Button
                    variant="contained"
                    disabled={pagoPendiente}
                    startIcon={<CheckCircleOutlined />}
                    onClick={() => openStatusTransition("COMPLETADO")}
                    sx={{
                      bgcolor: "#047857",
                      textTransform: "none",
                      fontWeight: 700,
                      borderRadius: 2.5,
                      boxShadow: "none",
                      "&:hover": { bgcolor: "#065F46", boxShadow: "none" },
                    }}
                  >
                    Marcar Completado
                  </Button>
                </span>
              </Tooltip>
            )}

            {transiciones.includes("RECHAZADO") && (
              <Button
                variant="outlined"
                startIcon={<HighlightOffOutlined />}
                onClick={() => openStatusTransition("RECHAZADO")}
                sx={{
                  borderColor: "#FECACA",
                  color: "#B91C1C",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  "&:hover": {
                    borderColor: "#B91C1C",
                    backgroundColor: "#FEF2F2",
                  },
                }}
              >
                Rechazar
              </Button>
            )}

            {transiciones.includes("CANCELADO") && (
              <Button
                variant="outlined"
                startIcon={<CancelOutlined />}
                onClick={() => openStatusTransition("CANCELADO")}
                sx={{
                  borderColor: "#E5E7EB",
                  color: "#4B5563",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2.5,
                  "&:hover": {
                    borderColor: "#9CA3AF",
                    backgroundColor: "#F3F4F6",
                  },
                }}
              >
                Cancelar
              </Button>
            )}
          </Box>
        </Box>

        {/* CANDADO FINANCIERO: ALERTA CLARA SI TIENE PAGO PENDIENTE */}
        {pagoPendiente && expedienteAbierto && (
          <Alert
            severity="warning"
            action={
              <Button
                color="inherit"
                size="small"
                onClick={() => setPagoModalOpen(true)}
                sx={{ fontWeight: 800, textTransform: "none", whiteSpace: "nowrap" }}
              >
                Vincular recibo
              </Button>
            }
            sx={{ mt: 2.25, borderRadius: 2.5 }}
          >
            <strong>Expedición bloqueada por pago pendiente:</strong> Debe vincular un
            recibo vigente de Caja o aplicar una exención autorizada antes de marcar el
            trámite como <strong>Completado</strong> y expedir la constancia oficial.
          </Alert>
        )}

        {/* ALERTA SI FUE RECHAZADO O CANCELADO */}
        {(tramite.estatus === "RECHAZADO" || tramite.estatus === "CANCELADO") &&
          tramite.motivo_resolucion && (
            <Alert
              severity={tramite.estatus === "RECHAZADO" ? "error" : "info"}
              sx={{ mt: 2.25, borderRadius: 2.5 }}
            >
              <strong>
                Motivo de {tramite.estatus === "RECHAZADO" ? "rechazo" : "cancelación"}:
              </strong>{" "}
              {tramite.motivo_resolucion}
            </Alert>
          )}
      </Paper>

      {/* CUERPO EN 2 COLUMNAS RESPONSIVAS */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            lg: "1.45fr 1fr",
          },
          gap: 3,
          alignItems: "start",
        }}
      >
        {/* COLUMNA IZQUIERDA: HABITANTE, DATOS CAPTURADOS Y EVIDENCIAS */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
          {/* 1. TARJETA HABITANTE SOLICITANTE + BOTÓN HISTORIAL (RF24) */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.25, md: 3 },
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: { xs: "flex-start", sm: "center" },
                flexDirection: { xs: "column", sm: "row" },
                gap: 1.5,
                mb: 2.5,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Avatar
                  sx={{
                    bgcolor: "#F4F1FC",
                    color: "#4E38A4",
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                  }}
                >
                  <PersonOutlined />
                </Avatar>
                <Box>
                  <Typography
                    sx={{ fontWeight: 800, color: "#111827", fontSize: "1.02rem" }}
                  >
                    Habitante solicitante
                  </Typography>
                  <Typography sx={{ fontSize: "0.8rem", color: "#6B7280" }}>
                    Datos vinculados del Padrón Municipal
                  </Typography>
                </Box>
              </Box>

              <Button
                size="small"
                variant="outlined"
                startIcon={<HistoryOutlined />}
                onClick={() => setHistorialDrawerOpen(true)}
                sx={{
                  borderColor: "#E5DFF8",
                  backgroundColor: "#F4F1FC",
                  color: "#4E38A4",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2,
                  "&:hover": {
                    borderColor: "#4E38A4",
                    backgroundColor: "#E5DFF8",
                  },
                }}
              >
                Ver historial del habitante
              </Button>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              <Box>
                <Typography sx={{ fontSize: "0.74rem", color: "#6B7280" }}>
                  NOMBRE COMPLETO
                </Typography>
                <Typography
                  sx={{ fontWeight: 700, color: "#111827", fontSize: "0.95rem" }}
                >
                  {formatNombreCompleto(habitante?.persona)}
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ fontSize: "0.74rem", color: "#6B7280" }}>
                  CURP
                </Typography>
                <Typography
                  sx={{
                    fontWeight: 700,
                    color: "#111827",
                    fontSize: "0.88rem",
                    fontFamily: "monospace",
                    wordBreak: "break-all",
                  }}
                >
                  {habitante?.persona?.curp || "SIN CURP"}
                </Typography>
              </Box>

              <Box>
                <Typography sx={{ fontSize: "0.74rem", color: "#6B7280" }}>
                  NÚMERO DE PADRÓN / ESTATUS
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.3 }}>
                  <Typography
                    sx={{ fontWeight: 800, color: "#4E38A4", fontSize: "0.88rem" }}
                  >
                    {habitante?.numero_padron || "—"}
                  </Typography>
                  <Chip
                    size="small"
                    label={estHabMeta.label}
                    sx={{
                      height: 21,
                      fontSize: "0.7rem",
                      fontWeight: 700,
                      bgcolor: estHabMeta.bg,
                      color: estHabMeta.color,
                    }}
                  />
                </Box>
              </Box>

              <Box>
                <Typography sx={{ fontSize: "0.74rem", color: "#6B7280" }}>
                  UNIDAD TERRITORIAL / CONTACTO
                </Typography>
                <Typography
                  sx={{ fontWeight: 600, color: "#374151", fontSize: "0.88rem" }}
                >
                  {habitante?.unidad_territorial?.nombre || "Cabecera Municipal"}
                </Typography>
                <Typography sx={{ fontSize: "0.77rem", color: "#6B7280" }}>
                  Tel: {habitante?.persona?.telefono || "No registrado"}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* 2. DATOS CAPTURADOS Y AUTORIDAD FIRMANTE */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.25, md: 3 },
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
              <Avatar
                sx={{
                  bgcolor: "#F4F1FC",
                  color: "#4E38A4",
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                }}
              >
                <DescriptionOutlined />
              </Avatar>
              <Box>
                <Typography
                  sx={{ fontWeight: 800, color: "#111827", fontSize: "1.02rem" }}
                >
                  Información capturada y firma oficial
                </Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "#6B7280" }}>
                  Detalles declarados en la solicitud y autoridad responsable de firma
                </Typography>
              </Box>
            </Box>

            {datosEntries.length === 0 ? (
              <Typography sx={{ color: "#6B7280", fontSize: "0.88rem" }}>
                No se capturaron campos adicionales para este expediente.
              </Typography>
            ) : (
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 2,
                }}
              >
                {datosEntries.map(([key, value]) => (
                  <Box
                    key={key}
                    sx={{
                      gridColumn:
                        key === "colindancias" ||
                        key === "observaciones" ||
                        key === "uso_constancia"
                          ? "1 / -1"
                          : "auto",
                      p: 1.5,
                      borderRadius: 2.5,
                      backgroundColor: "#F9FAFB",
                      border: "1px solid #F3F4F6",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "0.73rem",
                        fontWeight: 700,
                        color: "#6B7280",
                        textTransform: "uppercase",
                      }}
                    >
                      {CAMPOS_CAPTURADOS_LABELS[key] || key.replaceAll("_", " ")}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.4,
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        color: "#111827",
                        lineHeight: 1.5,
                        overflowWrap: "anywhere",
                      }}
                    >
                      {key === "ingreso_mensual_aprox"
                        ? formatCurrencyMXN(value)
                        : String(value)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}

            <Divider sx={{ my: 2.5 }} />

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
              }}
            >
              <GavelOutlined sx={{ color: "#4E38A4" }} />
              <Box>
                <Typography sx={{ fontSize: "0.75rem", color: "#6B7280" }}>
                  AUTORIDAD FIRMANTE ASIGNADA
                </Typography>
                <Typography
                  sx={{ fontWeight: 700, fontSize: "0.92rem", color: "#111827" }}
                >
                  {tramite.autoridad_firmante
                    ? `${formatNombreCompleto(
                        tramite.autoridad_firmante.persona
                      )} — ${tramite.autoridad_firmante.cargo}`
                    : "Sin autoridad asignada"}
                </Typography>
              </Box>
            </Box>
          </Paper>

          {/* 3. EVIDENCIAS ADJUNTAS + CARGA DE NUEVOS ARCHIVOS (RF22) */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.25, md: 3 },
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1,
                mb: 2,
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                <Avatar
                  sx={{
                    bgcolor: "#F4F1FC",
                    color: "#4E38A4",
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                  }}
                >
                  <AttachFileOutlined />
                </Avatar>
                <Box>
                  <Typography
                    sx={{ fontWeight: 800, color: "#111827", fontSize: "1.02rem" }}
                  >
                    Evidencias documentales ({tramite.evidencias?.length || 0})
                  </Typography>
                  <Typography sx={{ fontSize: "0.8rem", color: "#6B7280" }}>
                    Identificaciones y comprobantes integrados al expediente
                  </Typography>
                </Box>
              </Box>

              <Button
                size="small"
                variant={showUploader ? "text" : "outlined"}
                startIcon={<CloudUploadOutlined />}
                onClick={() => {
                  setShowUploader((prev) => !prev);
                  setNuevasEvidencias([]);
                }}
                sx={{
                  borderColor: "#4E38A4",
                  color: "#4E38A4",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2,
                }}
              >
                {showUploader ? "Ocultar cargador" : "Subir evidencias"}
              </Button>
            </Box>

            <Collapse in={showUploader}>
              <Box
                sx={{
                  mb: 2.5,
                  p: 2,
                  borderRadius: 3,
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #E5E7EB",
                }}
              >
                <EvidenciasUploader
                  files={nuevasEvidencias}
                  onChange={setNuevasEvidencias}
                />
                {nuevasEvidencias.length > 0 && (
                  <Box sx={{ mt: 2, display: "flex", justifyContent: "flex-end" }}>
                    <Button
                      variant="contained"
                      disabled={uploadingEvidencias}
                      onClick={handleGuardarNuevasEvidencias}
                      sx={{
                        bgcolor: "#4E38A4",
                        textTransform: "none",
                        fontWeight: 700,
                        borderRadius: 2,
                        boxShadow: "none",
                      }}
                    >
                      {uploadingEvidencias
                        ? "Subiendo archivos..."
                        : `Guardar ${nuevasEvidencias.length} archivo(s) en expediente`}
                    </Button>
                  </Box>
                )}
              </Box>
            </Collapse>

            {!tramite.evidencias?.length ? (
              <Box
                sx={{
                  p: 3,
                  textAlign: "center",
                  borderRadius: 2.5,
                  border: "1px dashed #D1D5DB",
                }}
              >
                <Typography sx={{ color: "#6B7280", fontSize: "0.88rem" }}>
                  Este expediente aún no tiene documentos soporte adjuntos.
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25 }}>
                {tramite.evidencias.map((ev) => {
                  const isImg = String(ev.tipo_mime || "").startsWith("image/");
                  return (
                    <Paper
                      key={ev.id}
                      elevation={0}
                      sx={{
                        p: 1.5,
                        borderRadius: 2.5,
                        border: "1px solid #E5E7EB",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 1.5,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.5,
                          minWidth: 0,
                        }}
                      >
                        <Avatar
                          sx={{
                            width: 38,
                            height: 38,
                            borderRadius: 2,
                            bgcolor: isImg ? "#E0F2FE" : "#FEF2F2",
                            color: isImg ? "#0369A1" : "#B91C1C",
                          }}
                        >
                          {isImg ? (
                            <ImageOutlined fontSize="small" />
                          ) : (
                            <PictureAsPdfOutlined fontSize="small" />
                          )}
                        </Avatar>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            noWrap
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.88rem",
                              color: "#111827",
                            }}
                          >
                            {ev.nombre_original}
                          </Typography>
                          <Typography sx={{ fontSize: "0.75rem", color: "#6B7280" }}>
                            {formatFileSize(ev.tamano_bytes)} ·{" "}
                            {dayjs(ev.created_at).format("DD/MM/YYYY HH:mm")}
                            {ev.usuario?.persona &&
                              ` · ${formatNombreCompleto(ev.usuario.persona)}`}
                          </Typography>
                        </Box>
                      </Box>

                      <Tooltip title="Visualizar / Descargar evidencia">
                        <IconButton
                          size="small"
                          onClick={() => openEvidenciaPreview(ev)}
                          sx={{
                            color: "#4E38A4",
                            bgcolor: "#F4F1FC",
                            borderRadius: 2,
                            "&:hover": { bgcolor: "#E5DFF8" },
                          }}
                        >
                          <OpenInNewOutlined fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Paper>
                  );
                })}
              </Box>
            )}
          </Paper>
        </Box>

        {/* COLUMNA DERECHA: ESTATUS FINANCIERO Y LÍNEA DE TIEMPO DE AUDITORÍA */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
          {/* 4. ESTATUS DE PAGO Y CONTROL DE CAJA (RF25) */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.25, md: 3 },
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2 }}>
              <Avatar
                sx={{
                  bgcolor: "#F4F1FC",
                  color: "#4E38A4",
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                }}
              >
                <AccountBalanceWalletOutlined />
              </Avatar>
              <Box>
                <Typography
                  sx={{ fontWeight: 800, color: "#111827", fontSize: "1.02rem" }}
                >
                  Estatus de pago y Control de Caja
                </Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "#6B7280" }}>
                  Seguimiento del cobro de derechos ante Tesorería Municipal
                </Typography>
              </Box>
            </Box>

            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                backgroundColor: "#F9FAFB",
                border: "1px solid #E5E7EB",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mb: 2,
              }}
            >
              <Typography sx={{ fontWeight: 700, color: "#374151", fontSize: "0.9rem" }}>
                Monto aplicado:
              </Typography>
              <Typography sx={{ fontWeight: 900, color: "#111827", fontSize: "1.35rem" }}>
                {formatCurrencyMXN(tramite.monto_aplicado)}
              </Typography>
            </Box>

            {tramite.exento_pago ? (
              <Alert
                severity="info"
                sx={{
                  borderRadius: 2.5,
                  backgroundColor: "#F4F1FC",
                  color: "#1F2937",
                  "& .MuiAlert-icon": { color: "#4E38A4" },
                }}
              >
                <strong>Exención de pago autorizada ($0.00 MXN).</strong>
                <br />
                Motivo: {tramite.motivo_exencion || "Sin detalle adicional."}
              </Alert>
            ) : !tramite.tipo_tramite?.requiere_pago ? (
              <Alert severity="success" sx={{ borderRadius: 2.5 }}>
                Trámite social gratuito por catálogo municipal.
              </Alert>
            ) : tramite.movimiento_caja ? (
              <Box
                sx={{
                  p: 2,
                  borderRadius: 2.5,
                  border: `1px solid ${movMeta?.border || "#A7F3D0"}`,
                  backgroundColor: movMeta?.bg || "#ECFDF5",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 0.75,
                  }}
                >
                  <Typography
                    sx={{ fontWeight: 800, color: "#111827", fontSize: "0.92rem" }}
                  >
                    {tramite.movimiento_caja.folio_recibo}
                  </Typography>
                  <Chip
                    size="small"
                    label={movMeta?.label || tramite.movimiento_caja.estatus}
                    sx={{
                      height: 22,
                      fontWeight: 700,
                      fontSize: "0.73rem",
                      bgcolor: "#FFFFFF",
                      color: movMeta?.color || "#047857",
                    }}
                  />
                </Box>
                <Typography sx={{ fontSize: "0.8rem", color: "#374151" }}>
                  Importe cobrado:{" "}
                  <strong>{formatCurrencyMXN(tramite.movimiento_caja.monto)}</strong>
                </Typography>
                <Typography sx={{ fontSize: "0.77rem", color: "#4B5563", mt: 0.25 }}>
                  Fecha movimiento:{" "}
                  {dayjs(tramite.movimiento_caja.fecha_movimiento).format(
                    "DD/MM/YYYY HH:mm"
                  )}
                </Typography>
              </Box>
            ) : (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1.75 }}>
                <Alert severity="warning" sx={{ borderRadius: 2.5 }}>
                  <strong>Pago pendiente en Caja.</strong> Aún no se ha registrado un
                  recibo vigente de Tesorería ni una exención autorizada para este
                  trámite.
                </Alert>

                {expedienteAbierto && (
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<ReceiptLongOutlined />}
                    onClick={() => setPagoModalOpen(true)}
                    sx={{
                      bgcolor: "#4E38A4",
                      textTransform: "none",
                      fontWeight: 700,
                      borderRadius: 2.5,
                      height: 42,
                      boxShadow: "none",
                      "&:hover": { bgcolor: "#3F2C88", boxShadow: "none" },
                    }}
                  >
                    Vincular recibo de Caja
                  </Button>
                )}
              </Box>
            )}
          </Paper>

          {/* 5. LÍNEA DE TIEMPO DE AUDITORÍA (`tramite_historial_estados`) — RF19, RF23 */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.25, md: 3 },
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
              <Avatar
                sx={{
                  bgcolor: "#F4F1FC",
                  color: "#4E38A4",
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                }}
              >
                <HistoryOutlined />
              </Avatar>
              <Box>
                <Typography
                  sx={{ fontWeight: 800, color: "#111827", fontSize: "1.02rem" }}
                >
                  Historial de estados y auditoría
                </Typography>
                <Typography sx={{ fontSize: "0.8rem", color: "#6B7280" }}>
                  Registro cronológico de revisiones, autorizaciones y resoluciones
                </Typography>
              </Box>
            </Box>

            <HistorialTimeline historial={tramite.historial_estados || []} />
          </Paper>
        </Box>
      </Box>

      {/* MODAL CAMBIO DE ESTATUS (RF19, RF23) */}
      <CambioEstatusModal
        open={statusModal.open}
        tramite={tramite}
        initialTargetStatus={statusModal.targetStatus}
        submitting={submittingStatus}
        onClose={() => setStatusModal({ open: false, targetStatus: "" })}
        onConfirm={handleConfirmCambioEstatus}
      />

      {/* MODAL CONSTANCIA HOJA CARTA PDF (RF15, RF16) */}
      <ConstanciaPdfModal
        open={pdfModalOpen}
        tramite={tramite}
        onClose={() => setPdfModalOpen(false)}
      />

      {/* DRAWER HISTORIAL COMPLETO DEL HABITANTE */}
      <HabitanteHistorialDrawer
        open={historialDrawerOpen}
        habitante={habitante}
        currentTramiteId={tramite.id}
        onClose={() => setHistorialDrawerOpen(false)}
      />

      {/* MODAL PARA VINCULAR RECIBO VIGENTE O AUTORIZAR EXENCIÓN */}
      <VincularPagoModal
        open={pagoModalOpen}
        tramite={tramite}
        submitting={submittingPago}
        onClose={() => setPagoModalOpen(false)}
        onConfirm={handleConfirmPago}
      />
    </Box>
  );
}
