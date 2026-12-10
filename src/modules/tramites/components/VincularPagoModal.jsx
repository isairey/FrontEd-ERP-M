import { useEffect, useState } from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  FormHelperText,
  GlobalStyles,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  TextField,
  Typography,
} from "@mui/material";
import { getMovimientosFinancieros } from "../services/catalogosService";
import {
  ESTATUS_MOVIMIENTO_FINANCIERO_META,
  formatCurrencyMXN,
  formatNombreCompleto,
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

/**
 * Modal institucional para vincular un recibo vigente de Caja o registrar
 * una exención autorizada en trámites con pago pendiente.
 *
 * @param {{
 *   open: boolean,
 *   tramite: import('../types/tramites.types').Tramite | null,
 *   submitting?: boolean,
 *   onClose: () => void,
 *   onConfirm: (tramiteId: number, payload: { exento_pago: boolean, motivo_exencion: string | null, movimiento_caja_id: number | null }) => Promise<void>
 * }} props
 */
export default function VincularPagoModal({
  open,
  tramite,
  submitting = false,
  onClose,
  onConfirm,
}) {
  const [recibosState, setRecibosState] = useState({
    loaded: false,
    items: [],
  });

  const {
    control,
    register,
    handleSubmit,
    reset,
    clearErrors,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      modalidad: "RECIBO", // 'RECIBO' | 'EXENCION'
      movimiento_caja_id: "",
      motivo_exencion: "",
    },
  });

  useEffect(() => {
    if (!open) return undefined;

    reset({
      modalidad: "RECIBO",
      movimiento_caja_id: "",
      motivo_exencion: "",
    });

    let active = true;
    getMovimientosFinancieros({ solo_vigentes: true }).then((list) => {
      if (active) {
        setRecibosState({
          loaded: true,
          items: list,
        });
      }
    });

    return () => {
      active = false;
    };
  }, [open, reset]);

  const modalidadWatch = useWatch({ control, name: "modalidad" });
  const esExencion = modalidadWatch === "EXENCION";

  if (!tramite) return null;

  const costoBase = Number(
    tramite.tipo_tramite?.costo_base ?? tramite.monto_aplicado ?? 0
  );

  const onSubmitForm = async (values) => {
    const modoExencion = values.modalidad === "EXENCION";

    if (modoExencion) {
      const confirm = await Swal.fire({
        title: "¿Confirmar exención de pago?",
        html: `Se condonará el pago de <strong>${formatCurrencyMXN(
          costoBase
        )}</strong> para el trámite <strong>${tramite.folio}</strong>.<br/><br/><strong>Motivo:</strong> ${
          values.motivo_exencion
        }`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#4E38A4",
        cancelButtonColor: "#6B7280",
        confirmButtonText: "Sí, autorizar exención",
        cancelButtonText: "Revisar",
        reverseButtons: true,
      });

      if (!confirm.isConfirmed) return;
    }

    await onConfirm(tramite.id, {
      exento_pago: modoExencion,
      motivo_exencion: modoExencion ? String(values.motivo_exencion || "").trim() : null,
      movimiento_caja_id: modoExencion ? null : Number(values.movimiento_caja_id),
    });
  };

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
              borderRadius: 3.5,
              border: "1px solid #E5E7EB",
            },
          },
        }}
      >
        <DialogTitle sx={{ pb: 1 }}>
          <Typography sx={{ fontWeight: 800, fontSize: "1.2rem", color: "#111827" }}>
            Vincular recibo de Caja o exención
          </Typography>
          <Typography sx={{ mt: 0.4, fontSize: "0.85rem", color: "#6B7280" }}>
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
                  Trámite solicitado
                </Typography>
                <Typography sx={{ fontWeight: 700, color: "#111827", fontSize: "0.92rem" }}>
                  {tramite.tipo_tramite?.nombre || "Constancia municipal"}
                </Typography>
              </Box>

              <Box sx={{ textAlign: "right" }}>
                <Typography sx={{ fontSize: "0.76rem", color: "#6B7280" }}>
                  Derechos a cubrir
                </Typography>
                <Typography sx={{ fontWeight: 800, color: "#4E38A4", fontSize: "1.05rem" }}>
                  {formatCurrencyMXN(esExencion ? 0 : costoBase)}
                </Typography>
              </Box>
            </Box>

            <Controller
              name="modalidad"
              control={control}
              render={({ field }) => (
                <RadioGroup
                  {...field}
                  onChange={(e) => {
                    const nextMode = e.target.value;
                    field.onChange(nextMode);
                    clearErrors(["movimiento_caja_id", "motivo_exencion"]);
                    if (nextMode === "EXENCION") {
                      setValue("movimiento_caja_id", "");
                    } else {
                      setValue("motivo_exencion", "");
                    }
                  }}
                  sx={{ mb: 2, gap: 0.5 }}
                >
                  <FormControlLabel
                    value="RECIBO"
                    control={
                      <Radio sx={{ "&.Mui-checked": { color: "#4E38A4" } }} />
                    }
                    label={
                      <Typography
                        sx={{ fontSize: "0.92rem", fontWeight: 600, color: "#111827" }}
                      >
                        Vincular recibo vigente emitido por Tesorería / Caja
                      </Typography>
                    }
                  />

                  <FormControlLabel
                    value="EXENCION"
                    control={
                      <Radio sx={{ "&.Mui-checked": { color: "#4E38A4" } }} />
                    }
                    label={
                      <Typography
                        sx={{ fontSize: "0.92rem", fontWeight: 600, color: "#111827" }}
                      >
                        Aplicar exención de pago autorizada ($0.00 MXN)
                      </Typography>
                    }
                  />
                </RadioGroup>
              )}
            />

            {!esExencion ? (
              !recibosState.loaded ? (
                <Box sx={{ py: 3, textAlign: "center" }}>
                  <CircularProgress size={24} sx={{ color: "#4E38A4" }} />
                </Box>
              ) : (
                <Controller
                  name="movimiento_caja_id"
                  control={control}
                  rules={{
                    validate: (val, formValues) => {
                      if (formValues.modalidad === "EXENCION") return true;
                      if (!val) {
                        return "Selecciona el recibo oficial de Caja para acreditar el pago.";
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
                      <InputLabel id="modal-recibo-caja-label">
                        Recibo oficial de Caja *
                      </InputLabel>
                      <Select
                        {...field}
                        labelId="modal-recibo-caja-label"
                        label="Recibo oficial de Caja *"
                      >
                        {recibosState.items.map((mov) => {
                          const meta = ESTATUS_MOVIMIENTO_FINANCIERO_META[mov.estatus];
                          return (
                            <MenuItem key={mov.id} value={String(mov.id)}>
                              {mov.folio_recibo} — {formatCurrencyMXN(mov.monto)} ·{" "}
                              {meta?.label || mov.estatus} (
                              {dayjs(mov.fecha_movimiento).format("DD/MM/YYYY")})
                            </MenuItem>
                          );
                        })}
                      </Select>
                      <FormHelperText>
                        {errors.movimiento_caja_id?.message ||
                          "Solo se muestran recibos vigentes validados en Tesorería."}
                      </FormHelperText>
                    </FormControl>
                  )}
                />
              )
            ) : (
              <TextField
                fullWidth
                multiline
                minRows={3}
                label="Motivo obligatorio de la exención *"
                placeholder="Ej. Persona adulta mayor con credencial INAPAM vigente conforme a Acuerdo de Cabildo..."
                error={Boolean(errors.motivo_exencion)}
                helperText={
                  errors.motivo_exencion?.message ||
                  "Quedará asentado en el expediente y en el historial administrativo."
                }
                sx={inputSx}
                {...register("motivo_exencion", {
                  validate: (val, formValues) => {
                    if (formValues.modalidad !== "EXENCION") return true;
                    const clean = String(val || "").trim();
                    if (!clean) {
                      return "El motivo de exención es obligatorio.";
                    }
                    if (clean.length < 10) {
                      return "Describe el motivo con al menos 10 caracteres.";
                    }
                    return true;
                  },
                })}
              />
            )}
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
                : esExencion
                  ? "Autorizar exención"
                  : "Vincular recibo"}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </>
  );
}
