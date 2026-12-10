import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Add,
  AttachFileOutlined,
  FileDownloadOutlined,
  KeyboardArrowDown,
  PictureAsPdfOutlined,
  PrintOutlined,
  PublishedWithChangesOutlined,
  SettingsSuggestOutlined,
  TableViewOutlined,
  VisibilityOutlined,
} from "@mui/icons-material";

import EstatusBadge from "../components/EstatusBadge";
import TramitesKpiCards from "../components/TramitesKpiCards";
import TramitesFilterBar from "../components/TramitesFilterBar";
import CambioEstatusModal from "../components/CambioEstatusModal";

import { getTiposTramite } from "../services/catalogosService";
import {
  cambiarEstatusTramite,
  descargarTramitePdfOficial,
  exportTramitesToExcelCsv,
  getTramites,
  openPrintReporteTramites,
} from "../services/tramitesService";
import {
  ESTATUS_MOVIMIENTO_FINANCIERO_META,
  ESTATUS_TRAMITE_META,
  formatCurrencyMXN,
  formatNombreCompleto,
  tienePagoPendiente,
} from "../types/tramites.types";

const INITIAL_FILTERS = {
  search: "",
  tipo_tramite_id: "TODOS",
  estatus: "TODOS",
  fecha_desde: "",
  fecha_hasta: "",
};

export default function TramitesBandejaPage() {
  const navigate = useNavigate();

  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [tiposTramite, setTiposTramite] = useState([]);
  const [tramites, setTramites] = useState([]);
  const [kpis, setKpis] = useState({
    total: 0,
    pendientes: 0,
    en_revision_autorizados: 0,
    completados: 0,
  });
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [refreshTick, setRefreshTick] = useState(0);

  // Paginación local de tabla
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  // Menú exportar reporte (RF26)
  const [exportAnchorEl, setExportAnchorEl] = useState(null);

  // Modal de cambio rápido de estatus (RF19, RF23)
  const [modalEstatusOpen, setModalEstatusOpen] = useState(false);
  const [tramiteSeleccionado, setTramiteSeleccionado] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);

  useEffect(() => {
    getTiposTramite()
      .then(setTiposTramite)
      .catch(() => setTiposTramite([]));
  }, []);

  useEffect(() => {
    let active = true;
    getTramites(filters)
      .then((response) => {
        if (!active) return;
        setTramites(response.data);
        setKpis(response.kpis);
        setErrorMsg("");
      })
      .catch((err) => {
        if (!active) return;
        setErrorMsg(err?.message || "No fue posible cargar la bandeja de trámites.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [filters, refreshTick]);

  const handleChangeFilter = (key, value) => {
    setPage(0);
    setLoading(true);
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setPage(0);
    setLoading(true);
    setFilters(INITIAL_FILTERS);
  };

  const handleOpenCambioEstatus = (tramite) => {
    setTramiteSeleccionado(tramite);
    setModalEstatusOpen(true);
  };

  const handleConfirmCambioEstatus = async (tramiteId, payload) => {
    setUpdatingStatus(true);
    try {
      const updated = await cambiarEstatusTramite(tramiteId, payload);
      setModalEstatusOpen(false);
      setTramiteSeleccionado(null);
      setLoading(true);
      setRefreshTick((n) => n + 1);

      await Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: `Folio ${updated.folio} actualizado a ${
          ESTATUS_TRAMITE_META[updated.estatus]?.label || updated.estatus
        }`,
        showConfirmButton: false,
        timer: 3200,
        timerProgressBar: true,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "No se pudo actualizar el estado",
        text: err?.message || "Ocurrió un error inesperado.",
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleDescargarPdfConstancia = async (tramite) => {
    try {
      await descargarTramitePdfOficial(tramite);
    } catch (err) {
      Swal.fire({
        icon: "warning",
        title: "No se pudo generar el PDF",
        text: err?.message || "Permite las ventanas emergentes para generar el PDF.",
        confirmButtonColor: "#4E38A4",
      });
    }
  };

  const handleExportCsv = () => {
    setExportAnchorEl(null);
    if (tramites.length === 0) return;
    exportTramitesToExcelCsv(tramites);
  };

  const handleExportPdfReporte = () => {
    setExportAnchorEl(null);
    if (tramites.length === 0) return;
    try {
      openPrintReporteTramites(tramites);
    } catch (err) {
      Swal.fire({
        icon: "warning",
        title: "No se pudo abrir la vista de impresión",
        text: err?.message,
        confirmButtonColor: "#4E38A4",
      });
    }
  };

  const paginatedTramites = tramites.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ minWidth: 0 }}>
      {/* ENCABEZADO INSTITUCIONAL (3 BOTONES EN UNA SOLA FILA EN ESCRITORIO) */}
      <Box
        sx={{
          mb: 2.75,
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "stretch", md: "center" },
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
        }}
      >
        <Box sx={{ minWidth: 0 }}>
          <Typography
            sx={{
              fontSize: { xs: "1.6rem", md: "1.95rem" },
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.7px",
              lineHeight: 1.15,
            }}
          >
            Trámites y Constancias
          </Typography>
          <Typography sx={{ mt: 0.5, color: "#6B7280", fontSize: "0.9rem" }}>
            Recepción, control de folios, validación documental y expedición de
            constancias municipales
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexWrap: { xs: "wrap", md: "nowrap" },
            alignItems: "center",
            gap: 1.25,
            flexShrink: 0,
          }}
        >
          <Button
            variant="outlined"
            startIcon={<SettingsSuggestOutlined />}
            onClick={() => navigate("/tramites/catalogo")}
            sx={{
              borderColor: "#E5E7EB",
              backgroundColor: "#FFFFFF",
              color: "#374151",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.5,
              px: 1.85,
              height: 42,
              whiteSpace: "nowrap",
              "&:hover": {
                borderColor: "#4E38A4",
                backgroundColor: "#F4F1FC",
                color: "#4E38A4",
              },
            }}
          >
            Catálogo y Plantillas
          </Button>

          <Button
            variant="outlined"
            startIcon={<FileDownloadOutlined />}
            endIcon={<KeyboardArrowDown />}
            disabled={tramites.length === 0}
            onClick={(e) => setExportAnchorEl(e.currentTarget)}
            sx={{
              borderColor: "#E5E7EB",
              backgroundColor: "#FFFFFF",
              color: "#374151",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.5,
              px: 1.85,
              height: 42,
              whiteSpace: "nowrap",
              "&:hover": {
                borderColor: "#4E38A4",
                backgroundColor: "#F4F1FC",
                color: "#4E38A4",
              },
            }}
          >
            Exportar ({tramites.length})
          </Button>

          <Menu
            anchorEl={exportAnchorEl}
            open={Boolean(exportAnchorEl)}
            onClose={() => setExportAnchorEl(null)}
            slotProps={{
              paper: {
                sx: {
                  mt: 1,
                  borderRadius: 2.5,
                  border: "1px solid #E5E7EB",
                  minWidth: 230,
                },
              },
            }}
          >
            <MenuItem onClick={handleExportCsv} sx={{ py: 1.2, fontSize: "0.9rem" }}>
              <TableViewOutlined sx={{ mr: 1.5, color: "#047857", fontSize: 20 }} />
              Descargar Excel (.CSV)
            </MenuItem>
            <MenuItem
              onClick={handleExportPdfReporte}
              sx={{ py: 1.2, fontSize: "0.9rem" }}
            >
              <PrintOutlined sx={{ mr: 1.5, color: "#4E38A4", fontSize: 20 }} />
              Reporte imprimible (PDF)
            </MenuItem>
          </Menu>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate("/tramites/nuevo")}
            sx={{
              bgcolor: "#4E38A4",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.5,
              px: 2.25,
              height: 42,
              whiteSpace: "nowrap",
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#3F2C88",
                boxShadow: "0 6px 16px rgba(78, 56, 164, 0.22)",
              },
            }}
          >
            Nueva Solicitud
          </Button>
        </Box>
      </Box>

      {/* TARJETAS KPI EN 1 FILA DE 4 COLUMNAS EN ESCRITORIO (RF20) */}
      <TramitesKpiCards
        kpis={kpis}
        loading={loading}
        activeStatusFilter={filters.estatus}
        onSelectFilter={(est) => handleChangeFilter("estatus", est)}
      />

      {/* BARRA DE BÚSQUEDA Y FILTROS (RF18, RF26) */}
      <TramitesFilterBar
        filters={filters}
        tiposTramite={tiposTramite}
        onChangeFilter={handleChangeFilter}
        onResetFilters={handleResetFilters}
      />

      {errorMsg && (
        <Alert severity="error" sx={{ mb: 2.5, borderRadius: 3 }}>
          {errorMsg}
        </Alert>
      )}

      {/* TABLA PRINCIPAL RESPONSIVA */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3.5,
          border: "1px solid #E5E7EB",
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
        }}
      >
        <Box
          sx={{
            px: { xs: 2, sm: 3 },
            py: 1.75,
            borderBottom: "1px solid #E5E7EB",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography sx={{ fontWeight: 700, color: "#111827", fontSize: "0.98rem" }}>
            Bandeja de solicitudes registradas
          </Typography>
          <Typography sx={{ color: "#6B7280", fontSize: "0.84rem" }}>
            Mostrando <strong>{tramites.length}</strong>{" "}
            {tramites.length === 1 ? "expediente" : "expedientes"}
          </Typography>
        </Box>

        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ minWidth: 940 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
                <TableCell
                  sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem", py: 1.5 }}
                >
                  FOLIO
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem", py: 1.5 }}
                >
                  HABITANTE / PADRÓN
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem", py: 1.5 }}
                >
                  TIPO DE TRÁMITE
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem", py: 1.5 }}
                >
                  SOLICITUD
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem", py: 1.5 }}
                >
                  PAGO / CAJA
                </TableCell>
                <TableCell
                  sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem", py: 1.5 }}
                >
                  ESTATUS
                </TableCell>
                <TableCell
                  align="right"
                  sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem", py: 1.5 }}
                >
                  ACCIONES RÁPIDAS
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                    <CircularProgress size={30} sx={{ color: "#4E38A4" }} />
                    <Typography sx={{ mt: 1.5, color: "#6B7280", fontSize: "0.9rem" }}>
                      Consultando expedientes municipales...
                    </Typography>
                  </TableCell>
                </TableRow>
              ) : paginatedTramites.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 6 }}>
                    <Typography
                      sx={{ fontWeight: 700, color: "#111827", fontSize: "1.02rem" }}
                    >
                      No se encontraron trámites con los criterios actuales
                    </Typography>
                    <Typography sx={{ mt: 0.75, color: "#6B7280", fontSize: "0.86rem" }}>
                      Prueba limpiando los filtros o registra una nueva solicitud en
                      ventanilla.
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<Add />}
                      onClick={() => navigate("/tramites/nuevo")}
                      sx={{
                        mt: 2.25,
                        bgcolor: "#4E38A4",
                        textTransform: "none",
                        fontWeight: 700,
                        borderRadius: 2.5,
                        boxShadow: "none",
                      }}
                    >
                      Registrar nueva solicitud
                    </Button>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedTramites.map((tramite) => {
                  const nombreHabitante = formatNombreCompleto(
                    tramite.habitante?.persona
                  );
                  const curp = tramite.habitante?.persona?.curp || "SIN CURP";
                  const numPadron = tramite.habitante?.numero_padron || "—";
                  const evidenciasCount = tramite.evidencias?.length || 0;
                  const transiciones =
                    ESTATUS_TRAMITE_META[tramite.estatus]?.transiciones || [];
                  const pagoPendiente = tienePagoPendiente(tramite);
                  const puedeImprimirPdf =
                    !pagoPendiente &&
                    (tramite.estatus === "COMPLETADO" ||
                      tramite.estatus === "AUTORIZADO");
                  const movMeta = tramite.movimiento_caja
                    ? ESTATUS_MOVIMIENTO_FINANCIERO_META[tramite.movimiento_caja.estatus]
                    : null;

                  return (
                    <TableRow
                      key={tramite.id}
                      hover
                      sx={{
                        transition: "background-color 0.15s ease",
                        "&:hover": {
                          backgroundColor: "#F4F1FC !important",
                        },
                      }}
                    >
                      {/* FOLIO */}
                      <TableCell sx={{ py: 1.75 }}>
                        <Typography
                          onClick={() => navigate(`/tramites/${tramite.id}`)}
                          sx={{
                            fontWeight: 800,
                            color: "#4E38A4",
                            fontSize: "0.88rem",
                            cursor: "pointer",
                            "&:hover": { textDecoration: "underline" },
                          }}
                        >
                          {tramite.folio}
                        </Typography>
                        {evidenciasCount > 0 && (
                          <Box
                            sx={{
                              mt: 0.3,
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 0.4,
                              color: "#6B7280",
                              fontSize: "0.74rem",
                            }}
                          >
                            <AttachFileOutlined sx={{ fontSize: 13 }} />
                            <span>
                              {evidenciasCount}{" "}
                              {evidenciasCount === 1 ? "evidencia" : "evidencias"}
                            </span>
                          </Box>
                        )}
                      </TableCell>

                      {/* HABITANTE */}
                      <TableCell sx={{ py: 1.75 }}>
                        <Typography
                          sx={{
                            fontWeight: 700,
                            color: "#111827",
                            fontSize: "0.88rem",
                          }}
                        >
                          {nombreHabitante}
                        </Typography>
                        <Typography
                          sx={{
                            color: "#6B7280",
                            fontSize: "0.76rem",
                            fontFamily: "monospace",
                            mt: 0.2,
                          }}
                        >
                          {curp} · {numPadron}
                        </Typography>
                      </TableCell>

                      {/* TIPO DE TRÁMITE */}
                      <TableCell sx={{ py: 1.75 }}>
                        <Typography
                          sx={{
                            fontWeight: 600,
                            color: "#1F2937",
                            fontSize: "0.86rem",
                          }}
                        >
                          {tramite.tipo_tramite?.nombre || "—"}
                        </Typography>
                        <Typography sx={{ color: "#6B7280", fontSize: "0.76rem" }}>
                          {tramite.habitante?.unidad_territorial?.nombre ||
                            "Cabecera Municipal"}
                        </Typography>
                      </TableCell>

                      {/* FECHA */}
                      <TableCell sx={{ py: 1.75 }}>
                        <Typography
                          sx={{ fontWeight: 600, color: "#374151", fontSize: "0.84rem" }}
                        >
                          {dayjs(tramite.fecha_solicitud).format("DD/MM/YYYY")}
                        </Typography>
                        <Typography sx={{ color: "#9CA3AF", fontSize: "0.75rem" }}>
                          {dayjs(tramite.fecha_solicitud).format("HH:mm [hrs]")}
                        </Typography>
                      </TableCell>

                      {/* PAGO / CAJA (ENUM MySQL: VIGENTE | PENDIENTE_CANCELACION | CANCELADO | CORREGIDO) */}
                      <TableCell sx={{ py: 1.75 }}>
                        {tramite.exento_pago ? (
                          <Box>
                            <Chip
                              size="small"
                              label="Exento de pago"
                              sx={{
                                bgcolor: "#F4F1FC",
                                color: "#4E38A4",
                                border: "1px solid #E5DFF8",
                                fontWeight: 700,
                                fontSize: "0.73rem",
                                height: 22,
                              }}
                            />
                            <Typography
                              sx={{ mt: 0.3, fontSize: "0.74rem", color: "#6B7280" }}
                            >
                              {formatCurrencyMXN(0)}
                            </Typography>
                          </Box>
                        ) : !tramite.tipo_tramite?.requiere_pago ? (
                          <Typography
                            sx={{ fontSize: "0.82rem", fontWeight: 600, color: "#047857" }}
                          >
                            Gratuito ($0.00)
                          </Typography>
                        ) : (
                          <Box>
                            <Typography
                              sx={{
                                fontWeight: 700,
                                color: "#111827",
                                fontSize: "0.86rem",
                              }}
                            >
                              {formatCurrencyMXN(tramite.monto_aplicado)}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.74rem",
                                fontWeight: 600,
                                color: movMeta ? movMeta.color : "#B45309",
                              }}
                            >
                              {tramite.movimiento_caja
                                ? `${tramite.movimiento_caja.folio_recibo} · ${
                                    movMeta?.label || tramite.movimiento_caja.estatus
                                  }`
                                : "Pendiente en caja"}
                            </Typography>
                          </Box>
                        )}
                      </TableCell>

                      {/* ESTATUS */}
                      <TableCell sx={{ py: 1.75 }}>
                        <EstatusBadge estatus={tramite.estatus} />
                      </TableCell>

                      {/* ACCIONES RÁPIDAS */}
                      <TableCell align="right" sx={{ py: 1.75 }}>
                        <Box
                          sx={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.65,
                          }}
                        >
                          <Tooltip title="Ver expediente y detalle">
                            <IconButton
                              size="small"
                              onClick={() => navigate(`/tramites/${tramite.id}`)}
                              sx={{
                                color: "#4E38A4",
                                bgcolor: "#F4F1FC",
                                borderRadius: 2,
                                "&:hover": { bgcolor: "#E5DFF8" },
                              }}
                            >
                              <VisibilityOutlined fontSize="small" />
                            </IconButton>
                          </Tooltip>

                          <Tooltip
                            title={
                              transiciones.length > 0
                                ? "Cambiar estado del trámite"
                                : "Estado final (sin cambios disponibles)"
                            }
                          >
                            <span>
                              <IconButton
                                size="small"
                                disabled={transiciones.length === 0}
                                onClick={() => handleOpenCambioEstatus(tramite)}
                                sx={{
                                  color: "#0369A1",
                                  bgcolor: "#E0F2FE",
                                  borderRadius: 2,
                                  "&:hover": { bgcolor: "#BAE6FD" },
                                  "&.Mui-disabled": {
                                    bgcolor: "#F3F4F6",
                                    color: "#D1D5DB",
                                  },
                                }}
                              >
                                <PublishedWithChangesOutlined fontSize="small" />
                              </IconButton>
                            </span>
                          </Tooltip>

                          <Tooltip
                            title={
                              puedeImprimirPdf
                                ? "Visualizar / Descargar PDF de constancia"
                                : pagoPendiente
                                  ? "Bloqueado hasta vincular recibo vigente de Caja o exención"
                                  : "Disponible cuando el trámite esté Autorizado o Completado"
                            }
                          >
                            <span>
                              <IconButton
                                size="small"
                                disabled={!puedeImprimirPdf}
                                onClick={() => handleDescargarPdfConstancia(tramite)}
                                sx={{
                                  color: "#047857",
                                  bgcolor: "#ECFDF5",
                                  borderRadius: 2,
                                  "&:hover": { bgcolor: "#D1FAE5" },
                                  "&.Mui-disabled": {
                                    bgcolor: "#F3F4F6",
                                    color: "#D1D5DB",
                                  },
                                }}
                              >
                                <PictureAsPdfOutlined fontSize="small" />
                              </IconButton>
                            </span>
                          </Tooltip>
                        </Box>
                      </TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={tramites.length}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => {
            setRowsPerPage(parseInt(e.target.value, 10));
            setPage(0);
          }}
          rowsPerPageOptions={[5, 8, 15, 25]}
          labelRowsPerPage="Filas por página:"
          labelDisplayedRows={({ from, to, count }) => `${from}–${to} de ${count}`}
          sx={{
            borderTop: "1px solid #E5E7EB",
            "& .MuiTablePagination-toolbar": {
              flexWrap: "wrap",
              justifyContent: { xs: "center", sm: "flex-end" },
              px: { xs: 1, sm: 2 },
              py: { xs: 0.75, sm: 0 },
              gap: 0.5,
            },
            "& .MuiTablePagination-spacer": {
              display: { xs: "none", sm: "flex" },
            },
          }}
        />
      </Paper>

      {/* MODAL CAMBIO DE ESTATUS (RF19, RF23) */}
      <CambioEstatusModal
        open={modalEstatusOpen}
        tramite={tramiteSeleccionado}
        submitting={updatingStatus}
        onClose={() => {
          setModalEstatusOpen(false);
          setTramiteSeleccionado(null);
        }}
        onConfirm={handleConfirmCambioEstatus}
      />
    </Box>
  );
}
