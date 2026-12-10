import { useEffect } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  InputAdornment,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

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

const switchSx = {
  "& .MuiSwitch-switchBase.Mui-checked": {
    color: "#4E38A4",
  },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
    backgroundColor: "#4E38A4",
  },
};

/**
 * Modal CRUD para crear o editar registros de `tipos_tramite` (RF21).
 *
 * @param {{
 *   open: boolean,
 *   initialData: import('../types/tramites.types').TipoTramite | null,
 *   submitting?: boolean,
 *   onClose: () => void,
 *   onSave: (values: Partial<import('../types/tramites.types').TipoTramite>) => Promise<void>
 * }} props
 */
export default function TipoTramiteFormModal({
  open,
  initialData = null,
  submitting = false,
  onClose,
  onSave,
}) {
  const isEditing = Boolean(initialData?.id);

  const {
    control,
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nombre: "",
      prefijo_folio: "",
      descripcion: "",
      requiere_pago: true,
      costo_base: "100",
      requiere_autorizacion: true,
      activo: true,
    },
  });

  useEffect(() => {
    if (!open) return;
    if (initialData) {
      reset({
        nombre: initialData.nombre || "",
        prefijo_folio: initialData.prefijo_folio || "",
        descripcion: initialData.descripcion || "",
        requiere_pago: Boolean(initialData.requiere_pago),
        costo_base: String(initialData.costo_base ?? 0),
        requiere_autorizacion: Boolean(initialData.requiere_autorizacion),
        activo: Boolean(initialData.activo),
      });
    } else {
      reset({
        nombre: "",
        prefijo_folio: "",
        descripcion: "",
        requiere_pago: true,
        costo_base: "100",
        requiere_autorizacion: true,
        activo: true,
      });
    }
  }, [open, initialData, reset]);

  const requierePagoWatch = useWatch({ control, name: "requiere_pago" });

  const onSubmitForm = async (values) => {
    await onSave({
      nombre: values.nombre.trim(),
      prefijo_folio: values.prefijo_folio.trim().toUpperCase(),
      descripcion: values.descripcion.trim(),
      requiere_pago: Boolean(values.requiere_pago),
      costo_base: values.requiere_pago ? Number(values.costo_base || 0) : 0,
      requiere_autorizacion: Boolean(values.requiere_autorizacion),
      activo: Boolean(values.activo),
    });
  };

  return (
    <Dialog
      open={open}
      onClose={submitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 3.5,
            border: "1px solid #E5E7EB",
          },
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography sx={{ fontWeight: 800, fontSize: "1.2rem", color: "#111827" }}>
          {isEditing ? "Editar Tipo de Trámite" : "Nuevo Tipo de Trámite"}
        </Typography>
        <Typography sx={{ mt: 0.4, fontSize: "0.85rem", color: "#6B7280" }}>
          Configura el prefijo de folio, las reglas de autorización y los derechos
          municipales
        </Typography>
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmitForm)} noValidate>
        <DialogContent sx={{ pt: 1.5 }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2.25 }}>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "2fr 1fr" },
                gap: 2,
              }}
            >
              <TextField
                fullWidth
                label="Nombre del trámite *"
                placeholder="Ej. Constancia de Modo Honesto de Vivir"
                error={Boolean(errors.nombre)}
                helperText={errors.nombre?.message}
                sx={inputSx}
                {...register("nombre", {
                  required: "El nombre del trámite es obligatorio.",
                  minLength: {
                    value: 5,
                    message: "Ingresa al menos 5 caracteres.",
                  },
                })}
              />

              <TextField
                fullWidth
                label="Prefijo folio *"
                placeholder="Ej. CMHV"
                error={Boolean(errors.prefijo_folio)}
                helperText={errors.prefijo_folio?.message || "2 a 6 letras/números"}
                sx={inputSx}
                slotProps={{
                  htmlInput: {
                    maxLength: 6,
                    style: { textTransform: "uppercase", fontWeight: 700 },
                  },
                }}
                {...register("prefijo_folio", {
                  required: "El prefijo es obligatorio.",
                  pattern: {
                    value: /^[A-Za-z0-9]{2,6}$/,
                    message: "Usa 2 a 6 letras o números sin espacios.",
                  },
                })}
              />
            </Box>

            <TextField
              fullWidth
              multiline
              minRows={2}
              label="Descripción institucional *"
              placeholder="Explica qué acredita este documento y para qué casos se expide..."
              error={Boolean(errors.descripcion)}
              helperText={errors.descripcion?.message}
              sx={inputSx}
              {...register("descripcion", {
                required: "La descripción es obligatoria.",
                minLength: {
                  value: 10,
                  message: "Describe el trámite con al menos 10 caracteres.",
                },
              })}
            />

            {/* REGLAS OPERATIVAS Y COSTO */}
            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                backgroundColor: "#F9FAFB",
                border: "1px solid #E5E7EB",
                display: "flex",
                flexDirection: "column",
                gap: 1.5,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                <Box>
                  <Typography
                    sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#111827" }}
                  >
                    Requiere pago de derechos
                  </Typography>
                  <Typography sx={{ fontSize: "0.78rem", color: "#6B7280" }}>
                    Si se desactiva, el trámite será gratuito ($0.00 MXN)
                  </Typography>
                </Box>

                <Controller
                  name="requiere_pago"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={Boolean(field.value)}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        field.onChange(checked);
                        if (!checked) setValue("costo_base", "0");
                      }}
                      sx={switchSx}
                    />
                  )}
                />
              </Box>

              {requierePagoWatch && (
                <TextField
                  fullWidth
                  size="small"
                  type="number"
                  label="Costo base en catálogo (MXN) *"
                  error={Boolean(errors.costo_base)}
                  helperText={errors.costo_base?.message}
                  sx={inputSx}
                  slotProps={{
                    htmlInput: { min: 1, step: "0.50" },
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                      ),
                    },
                  }}
                  {...register("costo_base", {
                    validate: (val) => {
                      if (!requierePagoWatch) return true;
                      const num = Number(val);
                      if (!Number.isFinite(num) || num <= 0) {
                        return "Ingresa un costo mayor a $0.00 MXN.";
                      }
                      return true;
                    },
                  })}
                />
              )}

              <Box
                sx={{
                  pt: 1,
                  borderTop: "1px solid #E5E7EB",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 1,
                }}
              >
                <Box>
                  <Typography
                    sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#111827" }}
                  >
                    Requiere autorización previa
                  </Typography>
                  <Typography sx={{ fontSize: "0.78rem", color: "#6B7280" }}>
                    Exige validación de Secretaría/Sindicatura antes de completar
                  </Typography>
                </Box>

                <Controller
                  name="requiere_autorizacion"
                  control={control}
                  render={({ field }) => (
                    <Switch
                      checked={Boolean(field.value)}
                      onChange={(e) => field.onChange(e.target.checked)}
                      sx={switchSx}
                    />
                  )}
                />
              </Box>

              <Box
                sx={{
                  pt: 1,
                  borderTop: "1px solid #E5E7EB",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{ fontWeight: 700, fontSize: "0.9rem", color: "#111827" }}
                >
                  Disponible en ventanilla (Activo)
                </Typography>

                <Controller
                  name="activo"
                  control={control}
                  render={({ field }) => (
                    <FormControlLabel
                      sx={{ mr: 0 }}
                      control={
                        <Switch
                          checked={Boolean(field.value)}
                          onChange={(e) => field.onChange(e.target.checked)}
                          sx={switchSx}
                        />
                      }
                      label={field.value ? "Activo" : "Inactivo"}
                    />
                  )}
                />
              </Box>
            </Box>
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 1.5, gap: 1 }}>
          <Button
            type="button"
            onClick={onClose}
            disabled={submitting}
            sx={{ color: "#4B5563", textTransform: "none", fontWeight: 700 }}
          >
            Cancelar
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={submitting}
            sx={{
              bgcolor: "#4E38A4",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.5,
              px: 3,
              boxShadow: "none",
              "&:hover": { bgcolor: "#3F2C88", boxShadow: "none" },
            }}
          >
            {submitting
              ? "Guardando..."
              : isEditing
                ? "Guardar cambios"
                : "Crear tipo de trámite"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
