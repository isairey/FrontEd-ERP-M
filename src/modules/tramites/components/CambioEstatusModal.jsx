import { useEffect, useMemo } from "react";
import { useForm, Controller, useWatch } from "react-hook-form";
import Swal from "sweetalert2";
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  GlobalStyles,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import EstatusBadge from "./EstatusBadge";
import {
  ESTATUS_TRAMITE_META,
  formatNombreCompleto,
  tienePagoPendiente,
} from "../types/tramites.types";

/**
 * Modal institucional para cambiar el estatus de un trámite con validación
 * de motivo obligatorio en rechazos/cancelaciones (RF19, RF23).
 *
 * @param {{
 *   open: boolean,
 *   tramite: import('../types/tramites.types').Tramite | null,
 *   initialTargetStatus?: string,
 *   submitting?: boolean,
 *   onClose: () => void,
 *   onConfirm: (tramiteId: number, data: { estatus_nuevo: string, motivo: string }) => Promise<void>
 * }} props
 */
export default function CambioEstatusModal({
  open,
  tramite,
  initialTargetStatus = "",
  submitting = false,
  onClose,
  onConfirm,
}) {
  const pagoPendiente = useMemo(() => tienePagoPendiente(tramite), [tramite]);

  const transicionesBase = useMemo(
    () => (tramite ? ESTATUS_TRAMITE_META[tramite.estatus]?.transiciones || [] : []),
    [tramite]
  );

  const transicionesDisponibles = useMemo(
    () =>
      pagoPendiente
        ? transicionesBase.filter((est) => est !== "COMPLETADO")
        : transicionesBase,
    [transicionesBase, pagoPendiente]
  );

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      estatus_nuevo: "",
      motivo: "",
    },
  });

  useEffect(() => {
    if (open && tramite) {
      const defaultNext =
        initialTargetStatus && transicionesDisponibles.includes(initialTargetStatus)
          ? initialTargetStatus
          : transicionesDisponibles[0] || "";
      reset({
        estatus_nuevo: defaultNext,
        motivo: "",
      });
    }
  }, [open, tramite, initialTargetStatus, reset, transicionesDisponibles]);

  const estatusSeleccionado = useWatch({ control, name: "estatus_nuevo" });
  const metaDestino = ESTATUS_TRAMITE_META[estatusSeleccionado];
  const motivoObligatorio = Boolean(metaDestino?.requiereMotivo);

  const onSubmitForm = async (values) => {
    if (!tramite) return;

    // Para acciones críticas (Rechazar o Cancelar) solicita confirmación explícita (RNF01)
    if (motivoObligatorio) {
      const confirmResult = await Swal.fire({
        title: `¿Confirmar ${metaDestino?.label?.toLowerCase()}?`,
        html: `El trámite <strong>${tramite.folio}</strong> cambiará a <strong>${metaDestino?.label}</strong>.<br/>Esta acción quedará asentada en el historial de auditoría.`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: estatusSeleccionado === "RECHAZADO" ? "#B91C1C" : "#4E38A4",
        cancelButtonColor: "#6B7280",
        confirmButtonText: `Sí, ${metaDestino?.label?.toLowerCase()}`,
        cancelButtonText: "Volver",
        reverseButtons: true,
      });

      if (!confirmResult.isConfirmed) return;
    }

    await onConfirm(tramite.id, {
      estatus_nuevo: values.estatus_nuevo,
      motivo: values.motivo.trim(),
    });
  };

  if (!tramite) return null;

  return (
    <>
      <GlobalStyles styles={{ ".swal2-container": { zIndex: "2000 !important" } }} />
      <Dialog
        open={open}
        onClose={submitting ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      slotProps={{
        paper: {
          sx: {
            borderRadius: 4,
            border: "1px solid #E5E7EB",
          },
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Typography sx={{ fontWeight: 800, fontSize: "1.2rem", color: "#111827" }}>
          Actualizar estado del trámite
        </Typography>
        <Typography sx={{ mt: 0.5, fontSize: "0.86rem", color: "#6B7280" }}>
          Folio <strong>{tramite.folio}</strong> ·{" "}
          {formatNombreCompleto(tramite.habitante?.persona)}
        </Typography>
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmitForm)} noValidate>
        <DialogContent sx={{ pt: 1.5 }}>
          <Box
            sx={{
              p: 2,
              mb: 2.5,
              borderRadius: 3,
              backgroundColor: "#F9FAFB",
              border: "1px solid #E5E7EB",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 1,
            }}
          >
            <Box>
              <Typography sx={{ fontSize: "0.78rem", color: "#6B7280" }}>
                Tipo de solicitud
              </Typography>
              <Typography sx={{ fontWeight: 700, color: "#111827", fontSize: "0.92rem" }}>
                {tramite.tipo_tramite?.nombre || "Trámite municipal"}
              </Typography>
            </Box>
            <Box sx={{ textAlign: "right" }}>
              <Typography sx={{ fontSize: "0.76rem", color: "#6B7280", mb: 0.4 }}>
                Estado actual
              </Typography>
              <EstatusBadge estatus={tramite.estatus} />
            </Box>
          </Box>

          {pagoPendiente && transicionesBase.includes("COMPLETADO") && (
            <Alert severity="warning" sx={{ mb: 2.25, borderRadius: 2.5 }}>
              <strong>Pago pendiente en Caja:</strong> Para marcar este trámite como{" "}
              <strong>Completado</strong> y expedir la constancia, primero debe
              vincularse un recibo vigente de Caja o una exención autorizada desde el
              detalle del expediente.
            </Alert>
          )}

          {transicionesDisponibles.length === 0 ? (
            <Alert severity="info" sx={{ borderRadius: 2.5 }}>
              Este trámite ya se encuentra en un estado final y no admite cambios
              adicionales.
            </Alert>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
              <Controller
                name="estatus_nuevo"
                control={control}
                rules={{ required: "Selecciona el nuevo estatus del trámite." }}
                render={({ field }) => (
                  <FormControl fullWidth error={Boolean(errors.estatus_nuevo)}>
                    <InputLabel id="nuevo-estatus-label">Nuevo estatus</InputLabel>
                    <Select
                      {...field}
                      labelId="nuevo-estatus-label"
                      label="Nuevo estatus"
                      sx={{
                        borderRadius: 2.5,
                        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#4E38A4",
                        },
                      }}
                    >
                      {transicionesDisponibles.map((est) => (
                        <MenuItem key={est} value={est}>
                          {ESTATUS_TRAMITE_META[est]?.label || est}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.estatus_nuevo && (
                      <FormHelperText>{errors.estatus_nuevo.message}</FormHelperText>
                    )}
                  </FormControl>
                )}
              />

              {motivoObligatorio && (
                <Alert severity="warning" sx={{ borderRadius: 2.5 }}>
                  Al marcar el trámite como{" "}
                  <strong>{metaDestino?.label?.toLowerCase()}</strong>, es obligatorio
                  registrar el motivo para respaldo administrativo del expediente.
                </Alert>
              )}

              <TextField
                fullWidth
                multiline
                minRows={3}
                label={
                  motivoObligatorio
                    ? "Motivo obligatorio de resolución *"
                    : "Observaciones / nota para historial (opcional)"
                }
                placeholder={
                  motivoObligatorio
                    ? "Describa con claridad la razón del rechazo o cancelación..."
                    : "Ej. Documentación cotejada y pago validado en caja..."
                }
                error={Boolean(errors.motivo)}
                helperText={
                  errors.motivo?.message ||
                  "Quedará asentado en el historial del expediente con fecha, hora y responsable."
                }
                {...register("motivo", {
                  validate: (val) => {
                    if (motivoObligatorio && !String(val || "").trim()) {
                      return "El motivo es obligatorio para rechazar o cancelar un trámite.";
                    }
                    if (motivoObligatorio && String(val || "").trim().length < 10) {
                      return "Describe el motivo con al menos 10 caracteres.";
                    }
                    return true;
                  },
                })}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 2.5,
                    "&.Mui-focused fieldset": {
                      borderColor: "#4E38A4",
                    },
                  },
                }}
              />
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 1.5, gap: 1 }}>
          <Button
            type="button"
            onClick={onClose}
            disabled={submitting}
            sx={{
              color: "#4B5563",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.5,
            }}
          >
            Cancelar
          </Button>

          {transicionesDisponibles.length > 0 && (
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              sx={{
                bgcolor:
                  estatusSeleccionado === "RECHAZADO" ? "#B91C1C" : "#4E38A4",
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 2.5,
                px: 3,
                boxShadow: "none",
                "&:hover": {
                  bgcolor:
                    estatusSeleccionado === "RECHAZADO" ? "#991B1B" : "#3F2C88",
                  boxShadow: "none",
                },
              }}
            >
              {submitting ? "Guardando..." : "Confirmar cambio"}
            </Button>
          )}
        </DialogActions>
      </form>
      </Dialog>
    </>
  );
}
