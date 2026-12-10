import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Controller, useForm, useWatch } from "react-hook-form";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import {
  Alert,
  Autocomplete,
  Avatar,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import {
  AccountBalanceWalletOutlined,
  ArrowBack,
  AssignmentTurnedInOutlined,
  BadgeOutlined,
  CheckCircleOutlined,
  DescriptionOutlined,
  GavelOutlined,
  PersonSearchOutlined,
  ReceiptLongOutlined,
  SaveOutlined,
} from "@mui/icons-material";

import EvidenciasUploader from "../components/EvidenciasUploader";
import {
  getAutoridadesPeriodo,
  getMovimientosFinancieros,
  getTiposTramite,
  searchHabitantes,
} from "../services/catalogosService";
import {
  createTramite,
  getSiguienteFolioPreview,
} from "../services/tramitesService";
import {
  CAMPOS_DINAMICOS_POR_PREFIJO,
  ESTATUS_HABITANTE_META,
  ESTATUS_MOVIMIENTO_FINANCIERO_META,
  MOTIVOS_DESTINO_FRECUENTES,
  formatCurrencyMXN,
  formatNombreCompleto,
  normalizeSearchText,
  validateNombreTestigo,
} from "../types/tramites.types";

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: 2.5,
    backgroundColor: "#FFFFFF",
    "&.Mui-focused fieldset": {
      borderColor: "#4E38A4",
    },
  },
  "& .MuiInputLabel-root.Mui-focused": {
    color: "#4E38A4",
  },
};

export default function NuevoTramitePage() {
  const navigate = useNavigate();

  // Catálogos cargados vía services/
  const [habitantes, setHabitantes] = useState([]);
  const [tiposTramite, setTiposTramite] = useState([]);
  const [autoridades, setAutoridades] = useState([]);
  const [movimientosCaja, setMovimientosCaja] = useState([]);
  const [loadingCatalogos, setLoadingCatalogos] = useState(true);

  // Estado para previsualización de folio automático (RF17) y evidencias (RF22)
  const [folioState, setFolioState] = useState({ tipoId: "", folio: "—" });
  const [archivosEvidencia, setArchivosEvidencia] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    setValue,
    trigger,
    formState: { errors },
  } = useForm({
    defaultValues: {
      habitante_id: null,
      tipo_tramite_id: "",
      autoridad_firmante_id: "",
      datos_capturados: {},
      observaciones: "",
      exento_pago: false,
      motivo_exencion: "",
      modo_pago: "PENDIENTE_EN_CAJA", // 'PENDIENTE_EN_CAJA' | 'VINCULAR_RECIBO'
      movimiento_caja_id: "",
    },
  });

  useEffect(() => {
    let active = true;
    async function loadInitialData() {
      setLoadingCatalogos(true);
      try {
        const [habs, tipos, auts, movs] = await Promise.all([
          searchHabitantes({ solo_activos: false }),
          getTiposTramite({ solo_activos: true }),
          getAutoridadesPeriodo({ solo_activas: true }),
          getMovimientosFinancieros({ solo_vigentes: true }),
        ]);

        if (!active) return;
        setHabitantes(habs);
        setTiposTramite(tipos);
        setAutoridades(auts);
        setMovimientosCaja(movs);

        if (tipos.length > 0) {
          setValue("tipo_tramite_id", String(tipos[0].id));
        }
        if (auts.length > 0) {
          setValue("autoridad_firmante_id", String(auts[0].id));
        }
      } finally {
        if (active) setLoadingCatalogos(false);
      }
    }
    loadInitialData();
    return () => {
      active = false;
    };
  }, [setValue]);

  const habitanteIdWatch = useWatch({ control, name: "habitante_id" });
  const tipoTramiteIdWatch = useWatch({ control, name: "tipo_tramite_id" });
  const exentoPagoWatch = useWatch({ control, name: "exento_pago" });
  const modoPagoWatch = useWatch({ control, name: "modo_pago" });
  const datosCapturadosWatch = useWatch({ control, name: "datos_capturados" });

  const habitanteSeleccionado = useMemo(
    () => habitantes.find((h) => Number(h.id) === Number(habitanteIdWatch)) || null,
    [habitantes, habitanteIdWatch]
  );

  const nombreSolicitanteActual = useMemo(
    () =>
      habitanteSeleccionado
        ? formatNombreCompleto(habitanteSeleccionado.persona)
        : "",
    [habitanteSeleccionado]
  );

  const tipoSeleccionado = useMemo(
    () =>
      tiposTramite.find((t) => Number(t.id) === Number(tipoTramiteIdWatch)) || null,
    [tiposTramite, tipoTramiteIdWatch]
  );

  // Habitantes activos sugeribles como testigos (excluye al solicitante)
  const habitantesActivosParaTestigo = useMemo(
    () =>
      habitantes
        .filter(
          (h) =>
            h.estatus === "ACTIVO" &&
            Number(h.id) !== Number(habitanteIdWatch || -1)
        )
        .map((h) => ({
          id: h.id,
          nombreCompleto: formatNombreCompleto(h.persona),
          numero_padron: h.numero_padron,
          barrio: h.unidad_territorial?.nombre || "Cabecera Municipal",
        })),
    [habitantes, habitanteIdWatch]
  );

  // Campos dinámicos según el prefijo del trámite seleccionado
  const camposDinamicos = useMemo(() => {
    if (!tipoSeleccionado) return CAMPOS_DINAMICOS_POR_PREFIJO.DEFAULT;
    return (
      CAMPOS_DINAMICOS_POR_PREFIJO[tipoSeleccionado.prefijo_folio] ||
      CAMPOS_DINAMICOS_POR_PREFIJO.DEFAULT
    );
  }, [tipoSeleccionado]);

  // Actualiza previsualización del folio automático cuando cambia `tipo_tramite_id` (RF17)
  useEffect(() => {
    if (!tipoTramiteIdWatch) return undefined;

    let active = true;
    getSiguienteFolioPreview(tipoTramiteIdWatch).then((res) => {
      if (active) {
        setFolioState({
          tipoId: String(tipoTramiteIdWatch),
          folio: res.folio_sugerido,
        });
      }
    });

    return () => {
      active = false;
    };
  }, [tipoTramiteIdWatch]);

  const loadingFolio =
    Boolean(tipoTramiteIdWatch) && folioState.tipoId !== String(tipoTramiteIdWatch);
  const folioPreview = tipoTramiteIdWatch ? folioState.folio : "—";

  const montoAplicado = useMemo(() => {
    if (!tipoSeleccionado || !tipoSeleccionado.requiere_pago || exentoPagoWatch) {
      return 0;
    }
    return Number(tipoSeleccionado.costo_base || 0);
  }, [tipoSeleccionado, exentoPagoWatch]);

  const onSubmit = async (values) => {
    // Acción crítica: confirmar explícitamente si se aplica exención de pago (RNF01, RF25)
    if (tipoSeleccionado?.requiere_pago && values.exento_pago) {
      const confirmExencion = await Swal.fire({
        title: "¿Confirmar exención de pago?",
        html: `Se condonará el costo base de <strong>${formatCurrencyMXN(
          tipoSeleccionado.costo_base
        )}</strong> para este trámite.<br/><br/><strong>Motivo registrado:</strong> ${
          values.motivo_exencion
        }`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#4E38A4",
        cancelButtonColor: "#6B7280",
        confirmButtonText: "Sí, aplicar exención y registrar",
        cancelButtonText: "Revisar",
        reverseButtons: true,
      });

      if (!confirmExencion.isConfirmed) return;
    }

    // Construir objeto limpio `datos_capturados` solo con campos activos del trámite
    const datosCapturadosLimpios = {};
    camposDinamicos.forEach((campo) => {
      const rawVal = values.datos_capturados?.[campo.name];
      if (rawVal !== undefined && rawVal !== null && String(rawVal).trim() !== "") {
        datosCapturadosLimpios[campo.name] =
          campo.type === "number"
            ? Number(rawVal)
            : String(rawVal).replace(/\s+/g, " ").trim();
      }
    });
    if (values.observaciones?.trim()) {
      datosCapturadosLimpios.observaciones = values.observaciones.trim();
    }

    setSubmitting(true);
    try {
      const creado = await createTramite(
        {
          habitante_id: Number(values.habitante_id),
          tipo_tramite_id: Number(values.tipo_tramite_id),
          autoridad_firmante_id: Number(values.autoridad_firmante_id),
          datos_capturados: datosCapturadosLimpios,
          monto_aplicado: montoAplicado,
          exento_pago: Boolean(values.exento_pago),
          motivo_exencion: values.exento_pago ? values.motivo_exencion.trim() : null,
          movimiento_caja_id:
            !values.exento_pago && values.modo_pago === "VINCULAR_RECIBO"
              ? Number(values.movimiento_caja_id)
              : null,
        },
        archivosEvidencia
      );

      await Swal.fire({
        icon: "success",
        title: "Solicitud registrada con éxito",
        html: `Se asignó el folio oficial <strong style="color:#4E38A4;font-size:1.15rem">${
          creado.folio
        }</strong>${
          creado.movimiento_caja
            ? `<br/><span style="font-size:0.9rem;color:#047857">Recibo vinculado: <strong>${creado.movimiento_caja.folio_recibo} (Recibo vigente)</strong></span>`
            : tipoSeleccionado?.requiere_pago && !values.exento_pago
              ? `<br/><span style="font-size:0.88rem;color:#B45309">Estatus financiero: <strong>Pendiente en Control de Caja</strong></span>`
              : ""
        }`,
        confirmButtonColor: "#4E38A4",
        confirmButtonText: "Ver expediente",
        showCancelButton: true,
        cancelButtonText: "Ir a la Bandeja",
        cancelButtonColor: "#6B7280",
      }).then((res) => {
        if (res.isConfirmed) {
          navigate(`/tramites/${creado.id}`);
        } else {
          navigate("/tramites");
        }
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error al registrar trámite",
        text: err?.message || "Verifica los campos e inténtalo nuevamente.",
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingCatalogos) {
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
          Cargando padrón municipal y catálogo de trámites...
        </Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ minWidth: 0 }}>
      {/* NAVEGACIÓN SUPERIOR */}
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

      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: { xs: "1.6rem", md: "2rem" },
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.7px",
            }}
          >
            Nueva Solicitud de Trámite
          </Typography>
          <Typography sx={{ mt: 0.5, color: "#6B7280", fontSize: "0.92rem" }}>
            Selecciona al habitante del padrón, captura los datos requeridos y adjunta la
            documentación soporte
          </Typography>
        </Box>

        <Chip
          label={`Fecha de recepción: ${dayjs().format("DD/MM/YYYY")}`}
          sx={{
            bgcolor: "#F4F1FC",
            color: "#4E38A4",
            border: "1px solid #E5DFF8",
            fontWeight: 700,
            height: 34,
          }}
        />
      </Box>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "2.1fr 1fr",
            },
            gap: 3,
            alignItems: "start",
          }}
        >
          {/* COLUMNA PRINCIPAL DEL FORMULARIO */}
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
            {/* 1. SELECCIÓN DE HABITANTE DEL PADRÓN NORMALIZADO */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.25, md: 3.25 },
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
                  <PersonSearchOutlined />
                </Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 800, color: "#111827", fontSize: "1.05rem" }}>
                    1. Habitante solicitante (Padrón Municipal)
                  </Typography>
                  <Typography sx={{ fontSize: "0.83rem", color: "#6B7280" }}>
                    Busca por nombre, apellidos (con o sin acentos), CURP o número de padrón
                  </Typography>
                </Box>
              </Box>

              <Controller
                name="habitante_id"
                control={control}
                rules={{
                  required: "Debes seleccionar un habitante registrado en el padrón.",
                }}
                render={({ field }) => (
                  <Autocomplete
                    options={habitantes}
                    value={
                      habitantes.find((h) => Number(h.id) === Number(field.value)) ||
                      null
                    }
                    onChange={(_, selectedOption) => {
                      field.onChange(selectedOption ? selectedOption.id : null);
                      if (tipoSeleccionado?.prefijo_folio === "CIDE") {
                        trigger(["datos_capturados.testigo_uno", "datos_capturados.testigo_dos"]);
                      }
                    }}
                    filterOptions={(options, state) => {
                      const q = normalizeSearchText(state.inputValue);
                      if (!q) return options;
                      return options.filter((opt) => {
                        const haystack = normalizeSearchText(
                          `${formatNombreCompleto(opt.persona)} ${opt.persona?.curp || ""} ${
                            opt.numero_padron || ""
                          } ${opt.unidad_territorial?.nombre || ""}`
                        );
                        return haystack.includes(q);
                      });
                    }}
                    getOptionLabel={(option) =>
                      `${formatNombreCompleto(option.persona)} — ${
                        option.persona?.curp || ""
                      } (${option.numero_padron})`
                    }
                    isOptionEqualToValue={(opt, val) => Number(opt.id) === Number(val.id)}
                    noOptionsText="No se encontraron habitantes con ese criterio"
                    renderOption={(props, option) => {
                      const { key, ...otherProps } = props;
                      const estMeta =
                        ESTATUS_HABITANTE_META[option.estatus] ||
                        ESTATUS_HABITANTE_META.ACTIVO;
                      return (
                        <Box
                          component="li"
                          key={key}
                          {...otherProps}
                          sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1,
                            width: "100%",
                            py: 1.2,
                            borderBottom: "1px solid #F3F4F6",
                          }}
                        >
                          <Box>
                            <Typography
                              sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#111827" }}
                            >
                              {formatNombreCompleto(option.persona)}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: "0.77rem",
                                color: "#6B7280",
                                fontFamily: "monospace",
                              }}
                            >
                              {option.persona?.curp} · {option.numero_padron} ·{" "}
                              {option.unidad_territorial?.nombre || "Cabecera"}
                            </Typography>
                          </Box>

                          <Box sx={{ display: "flex", gap: 0.75, alignItems: "center" }}>
                            <Chip
                              size="small"
                              label={
                                option.sujeto_obligaciones
                                  ? "Sujeto a obligaciones"
                                  : "Exento obligaciones"
                              }
                              sx={{
                                height: 22,
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                bgcolor: option.sujeto_obligaciones
                                  ? "#F4F1FC"
                                  : "#F3F4F6",
                                color: option.sujeto_obligaciones
                                  ? "#4E38A4"
                                  : "#4B5563",
                              }}
                            />
                            <Chip
                              size="small"
                              label={estMeta.label}
                              sx={{
                                height: 22,
                                fontSize: "0.7rem",
                                fontWeight: 700,
                                bgcolor: estMeta.bg,
                                color: estMeta.color,
                              }}
                            />
                          </Box>
                        </Box>
                      );
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Buscar habitante en el padrón *"
                        placeholder="Escribe nombre, CURP o PAD-TLX-..."
                        error={Boolean(errors.habitante_id)}
                        helperText={errors.habitante_id?.message}
                        sx={inputSx}
                      />
                    )}
                  />
                )}
              />

              {/* FICHA RESUMEN DEL HABITANTE SELECCIONADO */}
              {habitanteSeleccionado && (
                <Box
                  sx={{
                    mt: 2.5,
                    p: 2,
                    borderRadius: 3,
                    backgroundColor: "#F9FAFB",
                    border: "1px solid #E5E7EB",
                    display: "grid",
                    gridTemplateColumns: {
                      xs: "1fr",
                      sm: "repeat(2, minmax(0, 1fr))",
                      md: "repeat(4, minmax(0, 1fr))",
                    },
                    gap: 2,
                  }}
                >
                  <Box>
                    <Typography sx={{ fontSize: "0.73rem", color: "#6B7280" }}>
                      NOMBRE COMPLETO
                    </Typography>
                    <Typography sx={{ fontWeight: 700, fontSize: "0.88rem", color: "#111827" }}>
                      {formatNombreCompleto(habitanteSeleccionado.persona)}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: "0.73rem", color: "#6B7280" }}>
                      CURP / N° PADRÓN
                    </Typography>
                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: "0.81rem",
                        color: "#111827",
                        fontFamily: "monospace",
                        wordBreak: "break-all",
                      }}
                    >
                      {habitanteSeleccionado.persona?.curp}
                    </Typography>
                    <Typography sx={{ fontSize: "0.76rem", color: "#4E38A4", fontWeight: 700 }}>
                      {habitanteSeleccionado.numero_padron}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: "0.73rem", color: "#6B7280" }}>
                      DEMARCACIÓN
                    </Typography>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.86rem", color: "#374151" }}>
                      {habitanteSeleccionado.unidad_territorial?.nombre || "Cabecera"}
                    </Typography>
                    <Typography sx={{ fontSize: "0.75rem", color: "#6B7280" }}>
                      Tel: {habitanteSeleccionado.persona?.telefono || "No registrado"}
                    </Typography>
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: "0.73rem", color: "#6B7280", mb: 0.4 }}>
                      OBLIGACIONES COMUNITARIAS
                    </Typography>
                    <Chip
                      size="small"
                      icon={<BadgeOutlined sx={{ fontSize: "15px !important" }} />}
                      label={
                        habitanteSeleccionado.sujeto_obligaciones
                          ? "Sujeto a obligaciones"
                          : "No sujeto / Exento"
                      }
                      sx={{
                        bgcolor: habitanteSeleccionado.sujeto_obligaciones
                          ? "#F4F1FC"
                          : "#F3F4F6",
                        color: habitanteSeleccionado.sujeto_obligaciones
                          ? "#4E38A4"
                          : "#4B5563",
                        fontWeight: 700,
                        fontSize: "0.74rem",
                      }}
                    />
                  </Box>
                </Box>
              )}
            </Paper>

            {/* 2. TIPO DE TRÁMITE Y CAMPOS DINÁMICOS (`datos_capturados`) */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.25, md: 3.25 },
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
                  <Typography sx={{ fontWeight: 800, color: "#111827", fontSize: "1.05rem" }}>
                    2. Tipo de trámite y datos del expediente
                  </Typography>
                  <Typography sx={{ fontSize: "0.83rem", color: "#6B7280" }}>
                    Configura la constancia solicitada, autoridad firmante e información
                    específica
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "1.3fr 1fr" },
                  gap: 2.25,
                }}
              >
                <Controller
                  name="tipo_tramite_id"
                  control={control}
                  rules={{ required: "Selecciona un tipo de trámite." }}
                  render={({ field }) => (
                    <FormControl
                      fullWidth
                      error={Boolean(errors.tipo_tramite_id)}
                      sx={inputSx}
                    >
                      <InputLabel id="select-tipo-tramite-label">
                        Tipo de trámite *
                      </InputLabel>
                      <Select
                        {...field}
                        labelId="select-tipo-tramite-label"
                        label="Tipo de trámite *"
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          field.onChange(nextVal);
                          const selected = tiposTramite.find(
                            (t) => Number(t.id) === Number(nextVal)
                          );
                          if (selected && !selected.requiere_pago) {
                            setValue("exento_pago", false);
                            setValue("motivo_exencion", "");
                          }
                        }}
                      >
                        {tiposTramite.map((tipo) => (
                          <MenuItem key={tipo.id} value={String(tipo.id)}>
                            {tipo.prefijo_folio} — {tipo.nombre} (
                            {tipo.requiere_pago
                              ? formatCurrencyMXN(tipo.costo_base)
                              : "Gratuito"}
                            )
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.tipo_tramite_id && (
                        <FormHelperText>{errors.tipo_tramite_id.message}</FormHelperText>
                      )}
                    </FormControl>
                  )}
                />

                <Controller
                  name="autoridad_firmante_id"
                  control={control}
                  rules={{ required: "Selecciona la autoridad firmante." }}
                  render={({ field }) => (
                    <FormControl
                      fullWidth
                      error={Boolean(errors.autoridad_firmante_id)}
                      sx={inputSx}
                    >
                      <InputLabel id="select-autoridad-label">
                        Autoridad firmante *
                      </InputLabel>
                      <Select
                        {...field}
                        labelId="select-autoridad-label"
                        label="Autoridad firmante *"
                      >
                        {autoridades.map((aut) => (
                          <MenuItem key={aut.id} value={String(aut.id)}>
                            {formatNombreCompleto(aut.persona)} — {aut.cargo}
                          </MenuItem>
                        ))}
                      </Select>
                      {errors.autoridad_firmante_id && (
                        <FormHelperText>
                          {errors.autoridad_firmante_id.message}
                        </FormHelperText>
                      )}
                    </FormControl>
                  )}
                />
              </Box>

              {tipoSeleccionado?.descripcion && (
                <Alert
                  severity="info"
                  icon={<GavelOutlined fontSize="small" />}
                  sx={{
                    mt: 2,
                    borderRadius: 2.5,
                    backgroundColor: "#F4F1FC",
                    color: "#374151",
                    "& .MuiAlert-icon": { color: "#4E38A4" },
                  }}
                >
                  {tipoSeleccionado.descripcion}
                </Alert>
              )}

              <Divider sx={{ my: 3 }} />

              <Typography
                sx={{
                  mb: 2,
                  fontWeight: 700,
                  fontSize: "0.92rem",
                  color: "#111827",
                }}
              >
                Datos específicos requeridos para la constancia
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
                  gap: 2.25,
                }}
              >
                {camposDinamicos.map((campo) => {
                  const fieldPath = `datos_capturados.${campo.name}`;
                  const fieldError = errors.datos_capturados?.[campo.name];

                  // A.4 CAMPO ESPECIAL: TESTIGO CON AUTOCOMPLETE FREESOLO + VALIDACIÓN ESTRICTA
                  if (campo.type === "testigo") {
                    const otroTestigoValor =
                      datosCapturadosWatch?.[campo.otherWitnessField] || "";
                    const sugerenciasTestigo = habitantesActivosParaTestigo.filter(
                      (item) =>
                        normalizeSearchText(item.nombreCompleto) !==
                        normalizeSearchText(otroTestigoValor)
                    );

                    return (
                      <Box
                        key={`${tipoSeleccionado?.prefijo_folio || "DEF"}-${campo.name}`}
                      >
                        <Controller
                          name={fieldPath}
                          control={control}
                          defaultValue=""
                          rules={{
                            validate: (val) =>
                              validateNombreTestigo(val, {
                                nombreSolicitante: nombreSolicitanteActual,
                                nombreOtroTestigo:
                                  datosCapturadosWatch?.[campo.otherWitnessField] || "",
                              }),
                          }}
                          render={({ field }) => (
                            <Autocomplete
                              freeSolo
                              options={sugerenciasTestigo}
                              value={field.value || ""}
                              inputValue={field.value || ""}
                              onInputChange={(_, newInputValue) => {
                                field.onChange(newInputValue);
                              }}
                              onChange={(_, selectedOption) => {
                                if (typeof selectedOption === "string") {
                                  field.onChange(selectedOption);
                                } else if (selectedOption?.nombreCompleto) {
                                  field.onChange(selectedOption.nombreCompleto);
                                } else {
                                  field.onChange("");
                                }
                              }}
                              getOptionLabel={(opt) =>
                                typeof opt === "string"
                                  ? opt
                                  : opt.nombreCompleto || ""
                              }
                              filterOptions={(options, state) => {
                                const q = normalizeSearchText(state.inputValue);
                                if (!q) return options;
                                return options.filter((opt) =>
                                  normalizeSearchText(
                                    `${opt.nombreCompleto} ${opt.numero_padron} ${opt.barrio}`
                                  ).includes(q)
                                );
                              }}
                              renderOption={(props, opt) => {
                                const { key, ...restProps } = props;
                                return (
                                  <Box
                                    component="li"
                                    key={key}
                                    {...restProps}
                                    sx={{
                                      display: "flex",
                                      flexDirection: "column",
                                      alignItems: "flex-start !important",
                                      py: 0.9,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontWeight: 700,
                                        fontSize: "0.87rem",
                                        color: "#111827",
                                      }}
                                    >
                                      {opt.nombreCompleto}
                                    </Typography>
                                    <Typography
                                      sx={{ fontSize: "0.74rem", color: "#6B7280" }}
                                    >
                                      {opt.numero_padron} · {opt.barrio}
                                    </Typography>
                                  </Box>
                                );
                              }}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label={`${campo.label} *`}
                                  placeholder={campo.placeholder}
                                  error={Boolean(fieldError)}
                                  helperText={
                                    fieldError?.message ||
                                    "Selecciona del padrón o escribe nombre y apellidos (solo letras)."
                                  }
                                  sx={inputSx}
                                />
                              )}
                            />
                          )}
                        />
                      </Box>
                    );
                  }

                  // A.4 CAMPO ESPECIAL: MOTIVO O INSTITUCIÓN DESTINO CON OPCIONES FRECUENTES + MÍN 10 CARACTERES
                  if (campo.type === "motivo_destino") {
                    return (
                      <Box
                        key={`${tipoSeleccionado?.prefijo_folio || "DEF"}-${campo.name}`}
                        sx={{ gridColumn: "1 / -1" }}
                      >
                        <Controller
                          name={fieldPath}
                          control={control}
                          defaultValue=""
                          rules={{
                            validate: (val) => {
                              const clean = String(val || "").trim();
                              if (!clean) {
                                return "El motivo o institución destino es obligatorio.";
                              }
                              if (clean.length < 10) {
                                return "Describe el motivo o institución destino con al menos 10 caracteres.";
                              }
                              return true;
                            },
                          }}
                          render={({ field }) => (
                            <Autocomplete
                              freeSolo
                              options={MOTIVOS_DESTINO_FRECUENTES}
                              value={field.value || ""}
                              inputValue={field.value || ""}
                              onInputChange={(_, newInputValue) => {
                                field.onChange(newInputValue);
                              }}
                              onChange={(_, selectedValue) => {
                                field.onChange(selectedValue || "");
                              }}
                              filterOptions={(options, state) => {
                                const q = normalizeSearchText(state.inputValue);
                                if (!q) return options;
                                return options.filter((opt) =>
                                  normalizeSearchText(opt).includes(q)
                                );
                              }}
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label={`${campo.label} *`}
                                  placeholder={campo.placeholder}
                                  error={Boolean(fieldError)}
                                  helperText={
                                    fieldError?.message ||
                                    "Elige una opción frecuente o escribe un motivo específico (mín. 10 caracteres)."
                                  }
                                  sx={inputSx}
                                />
                              )}
                            />
                          )}
                        />
                      </Box>
                    );
                  }

                  // CAMPOS ESTÁNDAR (TEXTO / NÚMERO / TEXTAREA)
                  return (
                    <Box
                      key={`${tipoSeleccionado?.prefijo_folio || "DEF"}-${campo.name}`}
                      sx={{
                        gridColumn: campo.type === "textarea" ? "1 / -1" : "auto",
                      }}
                    >
                      <TextField
                        fullWidth
                        type={campo.type === "number" ? "number" : "text"}
                        multiline={campo.type === "textarea"}
                        minRows={campo.type === "textarea" ? 3 : undefined}
                        label={`${campo.label}${campo.required ? " *" : ""}`}
                        placeholder={campo.placeholder}
                        error={Boolean(fieldError)}
                        helperText={fieldError?.message}
                        sx={inputSx}
                        slotProps={
                          campo.type === "number"
                            ? { htmlInput: { min: 0 } }
                            : undefined
                        }
                        {...register(fieldPath, {
                          required: campo.required
                            ? `El campo "${campo.label.toLowerCase()}" es obligatorio.`
                            : false,
                        })}
                      />
                    </Box>
                  );
                })}

                <Box sx={{ gridColumn: "1 / -1" }}>
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Notas u observaciones internas de recepción (opcional)"
                    placeholder="Ej. Cotejado contra original en ventanilla, acude familiar con carta poder..."
                    sx={inputSx}
                    {...register("observaciones")}
                  />
                </Box>
              </Box>
            </Paper>

            {/* 3. CARGA DE EVIDENCIAS Y SOPORTE DOCUMENTAL (RF22) */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.25, md: 3.25 },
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
                  <AssignmentTurnedInOutlined />
                </Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 800, color: "#111827", fontSize: "1.05rem" }}>
                    3. Documentos y evidencias adjuntas
                  </Typography>
                  <Typography sx={{ fontSize: "0.83rem", color: "#6B7280" }}>
                    Digitalización de identificaciones, comprobantes y documentos soporte
                  </Typography>
                </Box>
              </Box>

              <EvidenciasUploader
                files={archivosEvidencia}
                onChange={setArchivosEvidencia}
              />
            </Paper>

            {/* 4. SECCIÓN DE COBRO, CAJA Y EXENCIÓN DE PAGO (RF25 — ENUM MySQL ESTRICTO) */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.25, md: 3.25 },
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
                  <AccountBalanceWalletOutlined />
                </Avatar>
                <Box>
                  <Typography sx={{ fontWeight: 800, color: "#111827", fontSize: "1.05rem" }}>
                    4. Derechos municipales, exención y Control de Caja
                  </Typography>
                  <Typography sx={{ fontSize: "0.83rem", color: "#6B7280" }}>
                    Control de pago de derechos ante Tesorería o autorización de exención
                  </Typography>
                </Box>
              </Box>

              {!tipoSeleccionado?.requiere_pago ? (
                <Alert
                  severity="success"
                  icon={<CheckCircleOutlined />}
                  sx={{ borderRadius: 3 }}
                >
                  <strong>Trámite gratuito por catálogo ($0.00 MXN).</strong> Este tipo de
                  constancia no genera cobro ni requiere recibo de Control de Caja.
                </Alert>
              ) : (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                  {/* SWITCH DE EXENCIÓN */}
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 3,
                      backgroundColor: exentoPagoWatch ? "#F4F1FC" : "#F9FAFB",
                      border: exentoPagoWatch
                        ? "1px solid #4E38A4"
                        : "1px solid #E5E7EB",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 1.5,
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{ fontWeight: 700, color: "#111827", fontSize: "0.93rem" }}
                      >
                        Aplicar exención de pago municipal
                      </Typography>
                      <Typography sx={{ fontSize: "0.8rem", color: "#6B7280" }}>
                        Condonación autorizada para adultos mayores, discapacidad o acuerdo
                        de Cabildo (requiere motivo obligatorio)
                      </Typography>
                    </Box>

                    <Controller
                      name="exento_pago"
                      control={control}
                      render={({ field }) => (
                        <FormControlLabel
                          control={
                            <Switch
                              checked={Boolean(field.value)}
                              onChange={(e) => field.onChange(e.target.checked)}
                              sx={{
                                "& .MuiSwitch-switchBase.Mui-checked": {
                                  color: "#4E38A4",
                                },
                                "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                                  {
                                    backgroundColor: "#4E38A4",
                                  },
                              }}
                            />
                          }
                          label={field.value ? "Exento ($0.00)" : "Cobro normal"}
                        />
                      )}
                    />
                  </Box>

                  {exentoPagoWatch ? (
                    <TextField
                      fullWidth
                      multiline
                      minRows={2}
                      label="Motivo obligatorio de exención de pago *"
                      placeholder="Ej. Persona adulta mayor con credencial INAPAM vigente conforme a Acuerdo de Cabildo 04/2026..."
                      error={Boolean(errors.motivo_exencion)}
                      helperText={
                        errors.motivo_exencion?.message ||
                        "Este motivo quedará registrado permanentemente en el expediente para auditoría."
                      }
                      sx={inputSx}
                      {...register("motivo_exencion", {
                        validate: (val, formValues) => {
                          if (!formValues.exento_pago) return true;
                          if (!String(val || "").trim()) {
                            return "Debes especificar el motivo legal o social de la exención.";
                          }
                          if (String(val || "").trim().length < 10) {
                            return "Describe el motivo de exención con al menos 10 caracteres.";
                          }
                          return true;
                        },
                      })}
                    />
                  ) : (
                    <Box>
                      <Typography
                        sx={{
                          fontWeight: 700,
                          fontSize: "0.88rem",
                          color: "#374151",
                          mb: 1,
                        }}
                      >
                        Estado de pago en Control de Caja:
                      </Typography>

                      <Controller
                        name="modo_pago"
                        control={control}
                        render={({ field }) => (
                          <RadioGroup {...field} sx={{ gap: 0.75 }}>
                            <FormControlLabel
                              value="PENDIENTE_EN_CAJA"
                              sx={{ alignItems: "flex-start", mr: 0 }}
                              control={
                                <Radio
                                  sx={{
                                    pt: 0.5,
                                    "&.Mui-checked": { color: "#4E38A4" },
                                  }}
                                />
                              }
                              label={
                                <Typography
                                  sx={{
                                    fontSize: "0.9rem",
                                    color: "#111827",
                                    overflowWrap: "anywhere",
                                  }}
                                >
                                  <strong>Pendiente de pago en Control de Caja</strong> (el
                                  solicitante acudirá a Tesorería a cubrir{" "}
                                  {formatCurrencyMXN(montoAplicado)})
                                </Typography>
                              }
                            />

                            <FormControlLabel
                              value="VINCULAR_RECIBO"
                              sx={{ alignItems: "flex-start", mr: 0 }}
                              control={
                                <Radio
                                  sx={{
                                    pt: 0.5,
                                    "&.Mui-checked": { color: "#4E38A4" },
                                  }}
                                />
                              }
                              label={
                                <Typography
                                  sx={{
                                    fontSize: "0.9rem",
                                    color: "#111827",
                                    overflowWrap: "anywhere",
                                  }}
                                >
                                  <strong>
                                    Vincular recibo vigente ya cobrado en Tesorería
                                  </strong>
                                </Typography>
                              }
                            />
                          </RadioGroup>
                        )}
                      />

                      {modoPagoWatch === "VINCULAR_RECIBO" && (
                        <Box sx={{ mt: 1.5 }}>
                          <Controller
                            name="movimiento_caja_id"
                            control={control}
                            rules={{
                              validate: (val, formValues) => {
                                if (
                                  !formValues.exento_pago &&
                                  formValues.modo_pago === "VINCULAR_RECIBO" &&
                                  !val
                                ) {
                                  return "Selecciona el recibo vigente de Control de Caja a vincular.";
                                }
                                return true;
                              },
                            }}
                            render={({ field }) => (
                              <FormControl
                                fullWidth
                                error={Boolean(errors.movimiento_caja_id)}
                                sx={inputSx}
                              >
                                <InputLabel id="select-recibo-caja-label">
                                  Recibo de Control de Caja *
                                </InputLabel>
                                <Select
                                  {...field}
                                  labelId="select-recibo-caja-label"
                                  label="Recibo de Control de Caja *"
                                >
                                  {movimientosCaja.map((mov) => {
                                    const meta =
                                      ESTATUS_MOVIMIENTO_FINANCIERO_META[mov.estatus];
                                    return (
                                      <MenuItem key={mov.id} value={String(mov.id)}>
                                        {mov.folio_recibo} — {formatCurrencyMXN(mov.monto)} ·{" "}
                                        {meta?.label || mov.estatus} (
                                        {dayjs(mov.fecha_movimiento).format("DD/MM/YYYY")})
                                      </MenuItem>
                                    );
                                  })}
                                </Select>
                                {errors.movimiento_caja_id && (
                                  <FormHelperText>
                                    {errors.movimiento_caja_id.message}
                                  </FormHelperText>
                                )}
                              </FormControl>
                            )}
                          />
                        </Box>
                      )}
                    </Box>
                  )}
                </Box>
              )}
            </Paper>
          </Box>

          {/* COLUMNA LATERAL: RESUMEN EN VIVO DE FOLIO Y MONTO (RF17, RF25) */}
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
              position: { lg: "sticky" },
              top: { lg: 24 },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <ReceiptLongOutlined sx={{ color: "#4E38A4" }} />
              <Typography sx={{ fontWeight: 800, color: "#111827", fontSize: "1.02rem" }}>
                Resumen de la solicitud
              </Typography>
            </Box>

            {/* CAJA PREVISUALIZACIÓN DE FOLIO AUTOMÁTICO */}
            <Box
              sx={{
                p: 2.25,
                mb: 2.5,
                borderRadius: 3,
                backgroundColor: "#F4F1FC",
                border: "1px solid #E5DFF8",
                textAlign: "center",
              }}
            >
              <Typography
                sx={{
                  fontSize: "0.73rem",
                  fontWeight: 700,
                  color: "#4E38A4",
                  letterSpacing: 0.8,
                  textTransform: "uppercase",
                }}
              >
                Folio automático asignable
              </Typography>

              <Typography
                sx={{
                  mt: 0.5,
                  fontSize: "1.55rem",
                  fontWeight: 900,
                  color: "#4E38A4",
                  letterSpacing: "-0.5px",
                }}
              >
                {loadingFolio ? "Calculando..." : folioPreview}
              </Typography>

              <Typography sx={{ mt: 0.25, fontSize: "0.75rem", color: "#6B7280" }}>
                Prefijo oficial: <strong>{tipoSeleccionado?.prefijo_folio || "—"}</strong>
              </Typography>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                <Typography sx={{ fontSize: "0.85rem", color: "#6B7280" }}>
                  Solicitante:
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.85rem",
                    fontWeight: 700,
                    color: "#111827",
                    textAlign: "right",
                  }}
                >
                  {habitanteSeleccionado
                    ? formatNombreCompleto(habitanteSeleccionado.persona)
                    : "Pendiente de elegir"}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                <Typography sx={{ fontSize: "0.85rem", color: "#6B7280" }}>
                  Trámite:
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    color: "#111827",
                    textAlign: "right",
                  }}
                >
                  {tipoSeleccionado?.nombre || "—"}
                </Typography>
              </Box>

              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                <Typography sx={{ fontSize: "0.85rem", color: "#6B7280" }}>
                  Requiere autorización:
                </Typography>
                <Chip
                  size="small"
                  label={
                    tipoSeleccionado?.requiere_autorizacion
                      ? "Sí (Secretaría/Sindicatura)"
                      : "Expedición directa"
                  }
                  sx={{
                    height: 22,
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    bgcolor: tipoSeleccionado?.requiere_autorizacion
                      ? "#FEF3C7"
                      : "#ECFDF5",
                    color: tipoSeleccionado?.requiere_autorizacion
                      ? "#B45309"
                      : "#047857",
                  }}
                />
              </Box>

              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}>
                <Typography sx={{ fontSize: "0.85rem", color: "#6B7280" }}>
                  Evidencias adjuntas:
                </Typography>
                <Typography sx={{ fontSize: "0.85rem", fontWeight: 700, color: "#111827" }}>
                  {archivosEvidencia.length}{" "}
                  {archivosEvidencia.length === 1 ? "archivo" : "archivos"}
                </Typography>
              </Box>

              <Divider sx={{ my: 0.75 }} />

              <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                <Typography sx={{ fontSize: "0.85rem", color: "#6B7280" }}>
                  Costo base catálogo:
                </Typography>
                <Typography sx={{ fontSize: "0.85rem", color: "#374151" }}>
                  {formatCurrencyMXN(tipoSeleccionado?.costo_base || 0)}
                </Typography>
              </Box>

              {exentoPagoWatch && tipoSeleccionado?.requiere_pago && (
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Typography sx={{ fontSize: "0.85rem", color: "#4E38A4", fontWeight: 600 }}>
                    Descuento por exención:
                  </Typography>
                  <Typography sx={{ fontSize: "0.85rem", color: "#4E38A4", fontWeight: 700 }}>
                    - {formatCurrencyMXN(tipoSeleccionado?.costo_base || 0)}
                  </Typography>
                </Box>
              )}

              <Box
                sx={{
                  p: 1.75,
                  borderRadius: 2.5,
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #E5E7EB",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography sx={{ fontWeight: 700, color: "#111827", fontSize: "0.92rem" }}>
                  Monto aplicado:
                </Typography>
                <Typography
                  sx={{ fontWeight: 900, color: "#111827", fontSize: "1.3rem" }}
                >
                  {formatCurrencyMXN(montoAplicado)}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mt: 3, display: "flex", flexDirection: "column", gap: 1.25 }}>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={submitting}
                startIcon={<SaveOutlined />}
                sx={{
                  bgcolor: "#4E38A4",
                  height: 48,
                  borderRadius: 2.5,
                  textTransform: "none",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                  boxShadow: "none",
                  "&:hover": {
                    bgcolor: "#3F2C88",
                    boxShadow: "0 8px 20px rgba(78, 56, 164, 0.24)",
                  },
                }}
              >
                {submitting ? "Registrando solicitud..." : "Registrar Solicitud"}
              </Button>

              <Button
                type="button"
                fullWidth
                variant="outlined"
                disabled={submitting}
                onClick={() => navigate("/tramites")}
                sx={{
                  borderColor: "#E5E7EB",
                  color: "#4B5563",
                  height: 42,
                  borderRadius: 2.5,
                  textTransform: "none",
                  fontWeight: 700,
                  "&:hover": {
                    borderColor: "#9CA3AF",
                    backgroundColor: "#F9FAFB",
                  },
                }}
              >
                Cancelar
              </Button>
            </Box>
          </Paper>
        </Box>
      </form>
    </Box>
  );
}
