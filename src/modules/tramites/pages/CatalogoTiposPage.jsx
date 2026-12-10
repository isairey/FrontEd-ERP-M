import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  InputAdornment,
  Paper,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Add,
  ArrowBack,
  ArticleOutlined,
  Close,
  EditOutlined,
  Search,
  SettingsSuggestOutlined,
} from "@mui/icons-material";

import TipoTramiteFormModal from "../components/TipoTramiteFormModal";
import PlantillaEditor from "../components/PlantillaEditor";
import {
  createTipoTramite,
  getTiposTramite,
  updateTipoTramite,
} from "../services/catalogosService";
import {
  formatCurrencyMXN,
  normalizeSearchText,
} from "../types/tramites.types";

export default function CatalogoTiposPage() {
  const navigate = useNavigate();

  // 'CATALOGO' | 'PLANTILLAS'
  const [activeTab, setActiveTab] = useState("CATALOGO");
  const [refreshTick, setRefreshTick] = useState(0);
  const [search, setSearch] = useState("");

  const [state, setState] = useState({
    loadedTick: -1,
    tipos: [],
    error: "",
  });

  const [selectedTipoForPlantilla, setSelectedTipoForPlantilla] = useState("");

  // Modal CRUD TipoTramite
  const [formModal, setFormModal] = useState({
    open: false,
    initialData: null,
  });
  const [savingTipo, setSavingTipo] = useState(false);

  useEffect(() => {
    let active = true;
    getTiposTramite({ solo_activos: false })
      .then((items) => {
        if (!active) return;
        setState({
          loadedTick: refreshTick,
          tipos: items,
          error: "",
        });
        setSelectedTipoForPlantilla((prev) =>
          prev ? prev : items[0]?.id || ""
        );
      })
      .catch((err) => {
        if (!active) return;
        setState({
          loadedTick: refreshTick,
          tipos: [],
          error: err?.message || "No se pudo cargar el catálogo de trámites.",
        });
      });

    return () => {
      active = false;
    };
  }, [refreshTick]);

  const loading = state.loadedTick !== refreshTick && state.tipos.length === 0;

  const tiposFiltrados = useMemo(() => {
    const q = normalizeSearchText(search);
    if (!q) return state.tipos;
    return state.tipos.filter((t) =>
      normalizeSearchText(`${t.prefijo_folio} ${t.nombre} ${t.descripcion}`).includes(
        q
      )
    );
  }, [state.tipos, search]);

  const handleSaveTipo = async (payload) => {
    setSavingTipo(true);
    try {
      if (formModal.initialData?.id) {
        await updateTipoTramite(formModal.initialData.id, payload);
      } else {
        const creado = await createTipoTramite(payload);
        setSelectedTipoForPlantilla(creado.id);
      }
      setFormModal({ open: false, initialData: null });
      setRefreshTick((n) => n + 1);

      await Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: formModal.initialData?.id
          ? "Tipo de trámite actualizado"
          : "Nuevo tipo de trámite creado con su plantilla inicial",
        showConfirmButton: false,
        timer: 3000,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "No se pudo guardar",
        text: err?.message || "Verifica que el prefijo no esté duplicado.",
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setSavingTipo(false);
    }
  };

  const handleToggleActivo = async (tipo) => {
    const nextActivo = !tipo.activo;

    if (!nextActivo) {
      const confirm = await Swal.fire({
        title: `¿Desactivar "${tipo.nombre}"?`,
        text: "Dejará de aparecer como opción para nuevas solicitudes en ventanilla, conservando intactos los trámites históricos.",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#4E38A4",
        cancelButtonColor: "#6B7280",
        confirmButtonText: "Sí, desactivar",
        cancelButtonText: "Cancelar",
        reverseButtons: true,
      });
      if (!confirm.isConfirmed) return;
    }

    try {
      await updateTipoTramite(tipo.id, { activo: nextActivo });
      setRefreshTick((n) => n + 1);
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error al actualizar estado",
        text: err?.message,
        confirmButtonColor: "#4E38A4",
      });
    }
  };

  const handleOpenPlantillaForTipo = (tipoId) => {
    setSelectedTipoForPlantilla(tipoId);
    setActiveTab("PLANTILLAS");
  };

  return (
    <Box sx={{ minWidth: 0 }}>
      {/* NAVEGACIÓN REGRESO */}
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

      {/* ENCABEZADO */}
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
        <Box>
          <Typography
            sx={{
              fontSize: { xs: "1.55rem", md: "1.95rem" },
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.7px",
            }}
          >
            Catálogo de Trámites y Plantillas Oficiales
          </Typography>
          <Typography sx={{ mt: 0.5, color: "#6B7280", fontSize: "0.9rem" }}>
            Administra los costos base, prefijos de folio y formatos oficiales de
            constancias municipales
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => setFormModal({ open: true, initialData: null })}
          sx={{
            bgcolor: "#4E38A4",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2.5,
            px: 2.5,
            height: 42,
            whiteSpace: "nowrap",
            alignSelf: { xs: "flex-start", md: "center" },
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#3F2C88",
              boxShadow: "0 6px 16px rgba(78, 56, 164, 0.22)",
            },
          }}
        >
          Nuevo Tipo de Trámite
        </Button>
      </Box>

      {/* SELECTOR DE SECCIÓN RESPONSIVO (SIN OVERFLOW EN MÓVIL 390px) */}
      <Paper
        elevation={0}
        sx={{
          p: 0.75,
          mb: 3,
          borderRadius: 3,
          border: "1px solid #E5E7EB",
          backgroundColor: "#FFFFFF",
          display: "inline-flex",
          flexWrap: "wrap",
          gap: 0.75,
          width: { xs: "100%", sm: "auto" },
        }}
      >
        <Button
          startIcon={<SettingsSuggestOutlined />}
          onClick={() => setActiveTab("CATALOGO")}
          sx={{
            flex: { xs: "1 1 100%", sm: "0 0 auto" },
            bgcolor: activeTab === "CATALOGO" ? "#4E38A4" : "transparent",
            color: activeTab === "CATALOGO" ? "#FFFFFF" : "#4B5563",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2.25,
            px: 2.25,
            py: 1,
            "&:hover": {
              bgcolor: activeTab === "CATALOGO" ? "#3F2C88" : "#F4F1FC",
            },
          }}
        >
          1. Catálogo de Tipos ({state.tipos.length})
        </Button>

        <Button
          startIcon={<ArticleOutlined />}
          onClick={() => setActiveTab("PLANTILLAS")}
          sx={{
            flex: { xs: "1 1 100%", sm: "0 0 auto" },
            bgcolor: activeTab === "PLANTILLAS" ? "#4E38A4" : "transparent",
            color: activeTab === "PLANTILLAS" ? "#FFFFFF" : "#4B5563",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2.25,
            px: 2.25,
            py: 1,
            "&:hover": {
              bgcolor: activeTab === "PLANTILLAS" ? "#3F2C88" : "#F4F1FC",
            },
          }}
        >
          2. Editor de Plantillas y Versiones
        </Button>
      </Paper>

      {state.error && (
        <Alert severity="error" sx={{ mb: 3, borderRadius: 3 }}>
          {state.error}
        </Alert>
      )}

      {loading ? (
        <Paper
          elevation={0}
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3.5,
            border: "1px solid #E5E7EB",
          }}
        >
          <CircularProgress sx={{ color: "#4E38A4" }} />
          <Typography sx={{ mt: 1.5, color: "#6B7280" }}>
            Cargando catálogo municipal...
          </Typography>
        </Paper>
      ) : activeTab === "CATALOGO" ? (
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3.5,
            border: "1px solid #E5E7EB",
            backgroundColor: "#FFFFFF",
            overflow: "hidden",
          }}
        >
          {/* BUSCADOR DEL CATÁLOGO */}
          <Box
            sx={{
              p: 2.25,
              borderBottom: "1px solid #E5E7EB",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            <TextField
              size="small"
              placeholder="Buscar por prefijo, nombre o descripción..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              sx={{
                width: { xs: "100%", sm: 380 },
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2.5,
                  "&.Mui-focused fieldset": { borderColor: "#4E38A4" },
                },
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: "#6B7280", fontSize: 20 }} />
                    </InputAdornment>
                  ),
                  endAdornment: search ? (
                    <InputAdornment position="end">
                      <IconButton size="small" onClick={() => setSearch("")}>
                        <Close fontSize="small" />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                },
              }}
            />

            <Typography sx={{ fontSize: "0.84rem", color: "#6B7280" }}>
              Activos:{" "}
              <strong>{state.tipos.filter((t) => Boolean(t.activo)).length}</strong> de{" "}
              {state.tipos.length}
            </Typography>
          </Box>

          <TableContainer sx={{ overflowX: "auto" }}>
            <Table sx={{ minWidth: 840 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: "#F9FAFB" }}>
                  <TableCell
                    sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem" }}
                  >
                    PREFIJO
                  </TableCell>
                  <TableCell
                    sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem" }}
                  >
                    TRÁMITE / DESCRIPCIÓN
                  </TableCell>
                  <TableCell
                    sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem" }}
                  >
                    COSTO BASE
                  </TableCell>
                  <TableCell
                    sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem" }}
                  >
                    REGLAS DE OPERACIÓN
                  </TableCell>
                  <TableCell
                    sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem" }}
                  >
                    ACTIVO
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontWeight: 700, color: "#4B5563", fontSize: "0.76rem" }}
                  >
                    ACCIONES
                  </TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {tiposFiltrados.map((tipo) => (
                  <TableRow
                    key={tipo.id}
                    hover
                    sx={{
                      opacity: tipo.activo ? 1 : 0.68,
                      "&:hover": { backgroundColor: "#F4F1FC !important" },
                    }}
                  >
                    <TableCell sx={{ py: 2 }}>
                      <Chip
                        label={tipo.prefijo_folio}
                        size="small"
                        sx={{
                          fontFamily: "monospace",
                          fontWeight: 800,
                          bgcolor: "#F4F1FC",
                          color: "#4E38A4",
                          border: "1px solid #E5DFF8",
                        }}
                      />
                    </TableCell>

                    <TableCell sx={{ py: 2, maxWidth: 360 }}>
                      <Typography
                        sx={{ fontWeight: 700, color: "#111827", fontSize: "0.9rem" }}
                      >
                        {tipo.nombre}
                      </Typography>
                      <Typography
                        sx={{
                          mt: 0.3,
                          color: "#6B7280",
                          fontSize: "0.79rem",
                          lineHeight: 1.45,
                        }}
                      >
                        {tipo.descripcion}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      {tipo.requiere_pago ? (
                        <Typography
                          sx={{ fontWeight: 800, color: "#111827", fontSize: "0.9rem" }}
                        >
                          {formatCurrencyMXN(tipo.costo_base)}
                        </Typography>
                      ) : (
                        <Chip
                          size="small"
                          label="Gratuito ($0.00)"
                          sx={{
                            bgcolor: "#ECFDF5",
                            color: "#047857",
                            fontWeight: 700,
                            fontSize: "0.74rem",
                          }}
                        />
                      )}
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                        <Chip
                          size="small"
                          label={
                            tipo.requiere_autorizacion
                              ? "Requiere autorización"
                              : "Expedición directa"
                          }
                          sx={{
                            height: 23,
                            fontSize: "0.73rem",
                            fontWeight: 700,
                            bgcolor: tipo.requiere_autorizacion
                              ? "#FEF3C7"
                              : "#E0F2FE",
                            color: tipo.requiere_autorizacion
                              ? "#B45309"
                              : "#0369A1",
                          }}
                        />
                      </Box>
                    </TableCell>

                    <TableCell sx={{ py: 2 }}>
                      <Switch
                        size="small"
                        checked={Boolean(tipo.activo)}
                        onChange={() => handleToggleActivo(tipo)}
                        sx={{
                          "& .MuiSwitch-switchBase.Mui-checked": {
                            color: "#4E38A4",
                          },
                          "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
                            backgroundColor: "#4E38A4",
                          },
                        }}
                      />
                    </TableCell>

                    <TableCell align="right" sx={{ py: 2 }}>
                      <Box
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.75,
                        }}
                      >
                        <Tooltip title="Editar configuración del trámite">
                          <IconButton
                            size="small"
                            onClick={() =>
                              setFormModal({ open: true, initialData: tipo })
                            }
                            sx={{
                              color: "#4E38A4",
                              bgcolor: "#F4F1FC",
                              borderRadius: 2,
                              "&:hover": { bgcolor: "#E5DFF8" },
                            }}
                          >
                            <EditOutlined fontSize="small" />
                          </IconButton>
                        </Tooltip>

                        <Tooltip title="Configurar formato oficial y versiones">
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<ArticleOutlined fontSize="small" />}
                            onClick={() => handleOpenPlantillaForTipo(tipo.id)}
                            sx={{
                              borderColor: "#E5DFF8",
                              color: "#4E38A4",
                              textTransform: "none",
                              fontWeight: 700,
                              fontSize: "0.78rem",
                              borderRadius: 2,
                              whiteSpace: "nowrap",
                              "&:hover": {
                                borderColor: "#4E38A4",
                                backgroundColor: "#F4F1FC",
                              },
                            }}
                          >
                            Plantilla
                          </Button>
                        </Tooltip>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      ) : (
        <PlantillaEditor
          tiposTramite={state.tipos}
          selectedTipoId={selectedTipoForPlantilla}
          onSelectTipoId={setSelectedTipoForPlantilla}
        />
      )}

      {/* MODAL CRUD TIPO DE TRÁMITE */}
      <TipoTramiteFormModal
        open={formModal.open}
        initialData={formModal.initialData}
        submitting={savingTipo}
        onClose={() => setFormModal({ open: false, initialData: null })}
        onSave={handleSaveTipo}
      />
    </Box>
  );
}
