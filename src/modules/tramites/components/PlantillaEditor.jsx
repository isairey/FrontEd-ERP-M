import { useEffect, useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  AutoFixHighOutlined,
  CheckCircleOutlined,
  CodeOutlined,
  FormatBold,
  HistoryOutlined,
  RestoreOutlined,
  SaveOutlined,
} from "@mui/icons-material";

import {
  activarVersionPlantilla,
  getPlantillasByTipo,
  saveNuevaVersionPlantilla,
} from "../services/catalogosService";
import { interpolatePlantillaHtml } from "../services/tramitesService";
import {
  PLANTILLA_VARIABLES,
  formatNombreCompleto,
} from "../types/tramites.types";

const SAMPLE_PREVIEW_VARS = {
  nombre: "María Elena Cruz Bautista",
  curp: "CUBM910415MOCRRA08",
  folio: "CORI-2026-0008",
  fecha: "09 de diciembre de 2026",
  entidad: "Heroica Ciudad de Tlaxiaco, Oaxaca",
  unidad_territorial: "Barrio San Diego",
  autoridad: "C.P. Rogelio Sánchez Ortiz",
  cargo_autoridad: "Secretario Municipal",
  uso_constancia: "Trámite de pasaporte ante SRE",
};

/**
 * Editor interactivo de plantillas oficiales (`plantillas_documento`) con inserción
 * de 9 variables a un clic, vista previa Hoja Carta en vivo y control de versiones — RF21.
 *
 * @param {{
 *   tiposTramite: import('../types/tramites.types').TipoTramite[],
 *   selectedTipoId: number | string,
 *   onSelectTipoId: (nextId: number) => void
 * }} props
 */
export default function PlantillaEditor({
  tiposTramite = [],
  selectedTipoId,
  onSelectTipoId,
}) {
  const textareaRef = useRef(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const [saving, setSaving] = useState(false);

  const [editorState, setEditorState] = useState({
    loadedKey: null,
    versiones: [],
    draftHtml: "",
    editingFromVersion: null,
  });

  const targetKey = selectedTipoId ? `${selectedTipoId}-${refreshTick}` : null;

  useEffect(() => {
    if (!targetKey || !selectedTipoId) return undefined;

    let active = true;
    getPlantillasByTipo(Number(selectedTipoId)).then((list) => {
      if (!active) return;
      const activa = list.find((v) => Boolean(v.activa)) || list[0] || null;
      setEditorState({
        loadedKey: targetKey,
        versiones: list,
        draftHtml: activa?.contenido_html || "",
        editingFromVersion: activa?.version || 1,
      });
    });

    return () => {
      active = false;
    };
  }, [selectedTipoId, targetKey]);

  const tipoActual = useMemo(
    () => tiposTramite.find((t) => Number(t.id) === Number(selectedTipoId)) || null,
    [tiposTramite, selectedTipoId]
  );

  const loading = Boolean(targetKey) && editorState.loadedKey !== targetKey;
  const versiones = editorState.versiones;
  const versionActiva = versiones.find((v) => Boolean(v.activa)) || null;
  const maxVersion = versiones.reduce(
    (max, item) => Math.max(max, Number(item.version)),
    0
  );

  const previewVars = useMemo(
    () => ({
      ...SAMPLE_PREVIEW_VARS,
      folio: `${tipoActual?.prefijo_folio || "TRM"}-2026-0008`,
    }),
    [tipoActual]
  );

  const previewRenderedHtml = useMemo(
    () => interpolatePlantillaHtml(editorState.draftHtml, previewVars),
    [editorState.draftHtml, previewVars]
  );

  // Inserta token o etiqueta HTML en la posición exacta del cursor del textarea
  const insertTextAtCursor = (snippet) => {
    const el = textareaRef.current;
    const current = editorState.draftHtml || "";

    if (!el) {
      setEditorState((prev) => ({ ...prev, draftHtml: `${current}${snippet}` }));
      return;
    }

    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const nextValue = current.slice(0, start) + snippet + current.slice(end);

    setEditorState((prev) => ({ ...prev, draftHtml: nextValue }));

    requestAnimationFrame(() => {
      el.focus();
      const cursorPos = start + snippet.length;
      el.setSelectionRange(cursorPos, cursorPos);
    });
  };

  const handleGuardarNuevaVersion = async () => {
    const cleanHtml = String(editorState.draftHtml || "").trim();
    if (cleanHtml.length < 20) {
      Swal.fire({
        icon: "warning",
        title: "Contenido insuficiente",
        text: "Escribe el cuerpo de la constancia antes de guardar una nueva versión.",
        confirmButtonColor: "#4E38A4",
      });
      return;
    }

    setSaving(true);
    try {
      const nueva = await saveNuevaVersionPlantilla(Number(selectedTipoId), {
        contenido_html: cleanHtml,
      });
      setRefreshTick((n) => n + 1);

      await Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: `Plantilla guardada y activada como Versión ${nueva.version}`,
        showConfirmButton: false,
        timer: 3200,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "No se pudo guardar la plantilla",
        text: err?.message,
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleReactivarVersion = async (plantilla) => {
    const confirm = await Swal.fire({
      title: `¿Reactivar Versión ${plantilla.version}?`,
      html: `La <strong>Versión ${plantilla.version}</strong> pasará a ser la plantilla oficial activa para futuros trámites de <strong>${
        tipoActual?.nombre || ""
      }</strong>. Ninguna versión histórica será eliminada.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#4E38A4",
      cancelButtonColor: "#6B7280",
      confirmButtonText: `Sí, activar v${plantilla.version}`,
      cancelButtonText: "Cancelar",
      reverseButtons: true,
    });

    if (!confirm.isConfirmed) return;

    setSaving(true);
    try {
      await activarVersionPlantilla(Number(selectedTipoId), plantilla.id);
      setRefreshTick((n) => n + 1);

      await Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: `Versión ${plantilla.version} reactivada correctamente`,
        showConfirmButton: false,
        timer: 2800,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error al reactivar versión",
        text: err?.message,
        confirmButtonColor: "#4E38A4",
      });
    } finally {
      setSaving(false);
    }
  };

  if (!tiposTramite.length) {
    return (
      <Alert severity="info" sx={{ borderRadius: 3 }}>
        Primero registra al menos un tipo de trámite en el catálogo para configurar su
        plantilla documental.
      </Alert>
    );
  }

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
      {/* BARRA SUPERIOR: SELECTOR DE TIPO DE TRÁMITE Y METADATOS DE VERSIÓN */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 2.5 },
          borderRadius: 3.5,
          border: "1px solid #E5E7EB",
          backgroundColor: "#FFFFFF",
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "stretch", md: "center" },
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
        }}
      >
        <FormControl
          size="small"
          sx={{
            minWidth: { xs: 0, md: 360 },
            width: { xs: "100%", md: "auto" },
            "& .MuiOutlinedInput-root": {
              borderRadius: 2.5,
              "&.Mui-focused fieldset": { borderColor: "#4E38A4" },
            },
          }}
        >
          <InputLabel id="plantilla-tipo-select">
            Tipo de trámite a configurar
          </InputLabel>
          <Select
            labelId="plantilla-tipo-select"
            label="Tipo de trámite a configurar"
            value={String(selectedTipoId || "")}
            onChange={(e) => onSelectTipoId(Number(e.target.value))}
          >
            {tiposTramite.map((t) => (
              <MenuItem key={t.id} value={String(t.id)}>
                {t.prefijo_folio} — {t.nombre}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box sx={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
          {versionActiva && (
            <Chip
              icon={<CheckCircleOutlined sx={{ fontSize: "16px !important" }} />}
              label={`Versión activa actual: v${versionActiva.version}`}
              sx={{
                bgcolor: "#ECFDF5",
                color: "#047857",
                border: "1px solid #A7F3D0",
                fontWeight: 700,
              }}
            />
          )}
          <Chip
            label={`${versiones.length} ${
              versiones.length === 1 ? "versión guardada" : "versiones en historial"
            }`}
            sx={{
              bgcolor: "#F4F1FC",
              color: "#4E38A4",
              fontWeight: 700,
            }}
          />
        </Box>
      </Paper>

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
          <CircularProgress size={30} sx={{ color: "#4E38A4" }} />
          <Typography sx={{ mt: 1.5, color: "#6B7280" }}>
            Cargando plantilla documental...
          </Typography>
        </Paper>
      ) : (
        <>
          {/* PANEL DIVIDIDO: EDITOR A LA IZQUIERDA + HOJA CARTA EN VIVO A LA DERECHA */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "1.05fr 1fr",
              },
              gap: 3,
              alignItems: "start",
            }}
          >
            {/* PANE IZQUIERDO: INSERCIÓN DE VARIABLES Y EDITOR HTML */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, md: 3 },
                borderRadius: 3.5,
                border: "1px solid #E5E7EB",
                backgroundColor: "#FFFFFF",
                minWidth: 0,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1,
                  mb: 1.5,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <CodeOutlined sx={{ color: "#4E38A4" }} />
                  <Typography
                    sx={{ fontWeight: 800, color: "#111827", fontSize: "1rem" }}
                  >
                    Redacción del formato oficial
                  </Typography>
                </Box>

                {editorState.editingFromVersion && (
                  <Typography sx={{ fontSize: "0.78rem", color: "#6B7280" }}>
                    Base cargada: <strong>v{editorState.editingFromVersion}</strong>
                  </Typography>
                )}
              </Box>

              {/* CHIPS DE INSERCIÓN DE LAS 9 VARIABLES A 1 CLIC */}
              <Box
                sx={{
                  p: 1.75,
                  mb: 2,
                  borderRadius: 2.5,
                  backgroundColor: "#F9FAFB",
                  border: "1px solid #E5E7EB",
                }}
              >
                <Typography
                  sx={{
                    fontSize: "0.76rem",
                    fontWeight: 700,
                    color: "#4B5563",
                    mb: 1,
                  }}
                >
                  Haz clic en una variable para insertarla donde esté el cursor:
                </Typography>

                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  {PLANTILLA_VARIABLES.map((v) => (
                    <Tooltip
                      key={v.token}
                      title={`${v.label} (Ej: ${v.ejemplo})`}
                      arrow
                    >
                      <Chip
                        size="small"
                        clickable
                        onClick={() => insertTextAtCursor(v.token)}
                        label={v.token}
                        sx={{
                          fontFamily: "monospace",
                          fontWeight: 700,
                          fontSize: "0.76rem",
                          bgcolor: "#F4F1FC",
                          color: "#4E38A4",
                          border: "1px solid #E5DFF8",
                          "&:hover": {
                            bgcolor: "#E5DFF8",
                          },
                        }}
                      />
                    </Tooltip>
                  ))}
                </Box>

                {/* ATAJOS RÁPIDOS DE FORMATO PARA PERSONAL NO TÉCNICO */}
                <Divider sx={{ my: 1.25 }} />
                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.75 }}>
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<FormatBold fontSize="small" />}
                    onClick={() => insertTextAtCursor("<strong>Texto resaltado</strong>")}
                    sx={{
                      color: "#374151",
                      textTransform: "none",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      py: 0.25,
                    }}
                  >
                    Negrita
                  </Button>
                  <Button
                    size="small"
                    variant="text"
                    startIcon={<AutoFixHighOutlined fontSize="small" />}
                    onClick={() =>
                      insertTextAtCursor(
                        '\n<p style="text-align:justify; line-height:1.8;">Nuevo párrafo oficial...</p>'
                      )
                    }
                    sx={{
                      color: "#374151",
                      textTransform: "none",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      py: 0.25,
                    }}
                  >
                    + Párrafo justificado
                  </Button>
                  <Button
                    size="small"
                    variant="text"
                    onClick={() =>
                      insertTextAtCursor(
                        '\n<h3 style="text-align:center; letter-spacing:3px; margin:20px 0;">HACE CONSTAR</h3>'
                      )
                    }
                    sx={{
                      color: "#374151",
                      textTransform: "none",
                      fontSize: "0.76rem",
                      fontWeight: 700,
                      py: 0.25,
                    }}
                  >
                    + Subtítulo centrado
                  </Button>
                </Box>
              </Box>

              <TextField
                fullWidth
                multiline
                minRows={13}
                maxRows={22}
                inputRef={textareaRef}
                value={editorState.draftHtml}
                onChange={(e) =>
                  setEditorState((prev) => ({ ...prev, draftHtml: e.target.value }))
                }
                placeholder="Escribe aquí el cuerpo de la constancia usando etiquetas simples y variables {{...}}"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2.5,
                    fontFamily: '"Consolas", "Courier New", monospace',
                    fontSize: "0.84rem",
                    lineHeight: 1.6,
                    "&.Mui-focused fieldset": { borderColor: "#4E38A4" },
                  },
                }}
              />

              <Box
                sx={{
                  mt: 2.25,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1.5,
                }}
              >
                <Typography sx={{ fontSize: "0.78rem", color: "#6B7280" }}>
                  Al guardar se creará la <strong>Versión {maxVersion + 1}</strong> sin
                  sobrescribir el historial anterior.
                </Typography>

                <Button
                  variant="contained"
                  startIcon={<SaveOutlined />}
                  disabled={saving}
                  onClick={handleGuardarNuevaVersion}
                  sx={{
                    bgcolor: "#4E38A4",
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 2.5,
                    px: 2.5,
                    boxShadow: "none",
                    "&:hover": { bgcolor: "#3F2C88", boxShadow: "none" },
                  }}
                >
                  {saving
                    ? "Guardando versión..."
                    : `Guardar como Versión ${maxVersion + 1} (Activa)`}
                </Button>
              </Box>
            </Paper>

            {/* PANE DERECHO: VISTA PREVIA EN VIVO EN FORMATO HOJA CARTA */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2, md: 3 },
                borderRadius: 3.5,
                border: "1px solid #E5E7EB",
                backgroundColor: "#F9FAFB",
                minWidth: 0,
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
                <Typography sx={{ fontWeight: 800, color: "#111827", fontSize: "1rem" }}>
                  Vista previa en vivo (Hoja Carta)
                </Typography>
                <Chip
                  size="small"
                  label="Datos de ejemplo interpolados"
                  sx={{
                    bgcolor: "#E0F2FE",
                    color: "#0369A1",
                    fontWeight: 700,
                    fontSize: "0.72rem",
                  }}
                />
              </Box>

              {/* HOJA CARTA ESCALADA Y RESPONSIVA */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.25, sm: 4 },
                  borderRadius: 2,
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #D1D5DB",
                  boxShadow: "0 8px 24px rgba(17, 24, 39, 0.06)",
                  fontFamily: '"Georgia", "Times New Roman", serif',
                  color: "#111827",
                  overflowX: "hidden",
                }}
              >
                {/* MEMBRETE */}
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: { xs: "flex-start", sm: "center" },
                    flexDirection: { xs: "column", sm: "row" },
                    gap: 1,
                    pb: 1.5,
                    mb: 2.5,
                    borderBottom: "3px double #4E38A4",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: "inherit",
                        fontWeight: 800,
                        fontSize: "0.84rem",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                      }}
                    >
                      H. Ayuntamiento Constitucional de Heroica Ciudad de Tlaxiaco
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        color: "#6B7280",
                        fontFamily: '"Segoe UI", sans-serif',
                      }}
                    >
                      Distrito XVI Tlaxiaco, Región Mixteca, Oaxaca · Administración
                      2025–2027
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      px: 1,
                      py: 0.4,
                      border: "1px solid #4E38A4",
                      borderRadius: 1,
                      color: "#4E38A4",
                      fontSize: "0.66rem",
                      fontWeight: 700,
                      fontFamily: '"Segoe UI", sans-serif',
                      textTransform: "uppercase",
                    }}
                  >
                    Vista Previa
                  </Box>
                </Box>

                {/* CUERPO RENDERIZADO */}
                <Box
                  sx={{
                    fontSize: "0.86rem",
                    lineHeight: 1.75,
                    wordBreak: "break-word",
                    "& p": { mb: 1.5 },
                  }}
                  dangerouslySetInnerHTML={{ __html: previewRenderedHtml }}
                />

                {/* FIRMA DE EJEMPLO */}
                <Box sx={{ mt: 5, textAlign: "center" }}>
                  <Typography
                    sx={{
                      fontFamily: "inherit",
                      fontWeight: 700,
                      fontSize: "0.78rem",
                      letterSpacing: "1.5px",
                      mb: 4.5,
                    }}
                  >
                    ATENTAMENTE
                  </Typography>
                  <Box
                    sx={{
                      width: { xs: "100%", sm: 230 },
                      maxWidth: 230,
                      mx: "auto",
                      borderTop: "1px solid #111827",
                      pt: 0.75,
                    }}
                  >
                    <Typography
                      sx={{ fontFamily: "inherit", fontWeight: 700, fontSize: "0.82rem" }}
                    >
                      {previewVars.autoridad}
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: "inherit",
                        fontSize: "0.75rem",
                        color: "#4B5563",
                      }}
                    >
                      {previewVars.cargo_autoridad}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            </Paper>
          </Box>

          {/* HISTORIAL DE VERSIONES DE LA PLANTILLA */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2, md: 3 },
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
              backgroundColor: "#FFFFFF",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
              <HistoryOutlined sx={{ color: "#4E38A4" }} />
              <Typography sx={{ fontWeight: 800, color: "#111827", fontSize: "1rem" }}>
                Historial de versiones del formato
              </Typography>
            </Box>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  md: "repeat(2, minmax(0, 1fr))",
                  xl: "repeat(3, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              {versiones.map((ver) => (
                <Paper
                  key={ver.id}
                  elevation={0}
                  sx={{
                    p: 2,
                    borderRadius: 3,
                    border: ver.activa
                      ? "2px solid #4E38A4"
                      : "1px solid #E5E7EB",
                    backgroundColor: ver.activa ? "#FAFAFE" : "#FFFFFF",
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 1,
                    }}
                  >
                    <Typography
                      sx={{ fontWeight: 800, color: "#111827", fontSize: "0.95rem" }}
                    >
                      Versión {ver.version}
                    </Typography>
                    <Chip
                      size="small"
                      label={ver.activa ? "Activa en producción" : "Histórica"}
                      sx={{
                        height: 22,
                        fontSize: "0.72rem",
                        fontWeight: 700,
                        bgcolor: ver.activa ? "#ECFDF5" : "#F3F4F6",
                        color: ver.activa ? "#047857" : "#4B5563",
                      }}
                    />
                  </Box>

                  <Typography sx={{ fontSize: "0.78rem", color: "#6B7280" }}>
                    Creada: {dayjs(ver.created_at).format("DD/MM/YYYY HH:mm")}
                  </Typography>
                  {ver.usuario_creador?.persona && (
                    <Typography sx={{ fontSize: "0.77rem", color: "#6B7280", mt: 0.2 }}>
                      Autor: {formatNombreCompleto(ver.usuario_creador.persona)}
                    </Typography>
                  )}

                  <Box
                    sx={{
                      mt: 1.75,
                      pt: 1.25,
                      borderTop: "1px solid #F3F4F6",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: 1,
                    }}
                  >
                    <Button
                      size="small"
                      onClick={() =>
                        setEditorState((prev) => ({
                          ...prev,
                          draftHtml: ver.contenido_html,
                          editingFromVersion: ver.version,
                        }))
                      }
                      sx={{
                        color: "#4E38A4",
                        textTransform: "none",
                        fontWeight: 700,
                        fontSize: "0.78rem",
                      }}
                    >
                      Cargar en editor
                    </Button>

                    {!ver.activa && (
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<RestoreOutlined fontSize="small" />}
                        disabled={saving}
                        onClick={() => handleReactivarVersion(ver)}
                        sx={{
                          borderColor: "#E5DFF8",
                          color: "#4E38A4",
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.76rem",
                          borderRadius: 2,
                          "&:hover": {
                            borderColor: "#4E38A4",
                            backgroundColor: "#F4F1FC",
                          },
                        }}
                      >
                        Reactivar
                      </Button>
                    )}
                  </Box>
                </Paper>
              ))}
            </Box>
          </Paper>
        </>
      )}
    </Box>
  );
}
