import {
  Box,
  Button,
  Chip,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  TextField,
} from "@mui/material";
import { Close, FilterAltOffOutlined, Search } from "@mui/icons-material";
import { ESTATUS_TRAMITE_LIST, ESTATUS_TRAMITE_META } from "../types/tramites.types";

/**
 * Barra de búsqueda y filtros multicriterio de la bandeja de trámites (RF18, RF26).
 * Compatible con `slotProps` de Material UI v9 para evitar encimamiento en inputs de fecha
 * y con distribución de 12 columnas que evita truncamientos en cualquier ancho de escritorio.
 *
 * @param {{
 *   filters: {
 *     search: string,
 *     tipo_tramite_id: string,
 *     estatus: string,
 *     fecha_desde: string,
 *     fecha_hasta: string
 *   },
 *   tiposTramite: import('../types/tramites.types').TipoTramite[],
 *   onChangeFilter: (key: string, value: string) => void,
 *   onResetFilters: () => void
 * }} props
 */
export default function TramitesFilterBar({
  filters,
  tiposTramite = [],
  onChangeFilter,
  onResetFilters,
}) {
  const activeCount = [
    Boolean(filters.search?.trim()),
    filters.tipo_tramite_id !== "TODOS",
    filters.estatus !== "TODOS",
    Boolean(filters.fecha_desde),
    Boolean(filters.fecha_hasta),
  ].filter(Boolean).length;

  const inputFocusSx = {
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

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.25,
        mb: 2.5,
        borderRadius: 3.5,
        border: "1px solid #E5E7EB",
        backgroundColor: "#FFFFFF",
      }}
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(12, minmax(0, 1fr))",
          },
          gap: 1.75,
          alignItems: "center",
        }}
      >
        {/* BÚSQUEDA POR FOLIO, NOMBRE, CURP O PADRÓN */}
        <Box
          sx={{
            gridColumn: {
              xs: "1 / -1",
              sm: "1 / -1",
              md: "span 7",
            },
          }}
        >
          <TextField
            size="small"
            fullWidth
            placeholder="Buscar por folio, nombre del habitante, CURP o N° padrón..."
            value={filters.search}
            onChange={(e) => onChangeFilter("search", e.target.value)}
            sx={inputFocusSx}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: "#6B7280", fontSize: 20 }} />
                  </InputAdornment>
                ),
                endAdornment: filters.search ? (
                  <InputAdornment position="end">
                    <IconButton
                      size="small"
                      onClick={() => onChangeFilter("search", "")}
                      aria-label="Limpiar búsqueda"
                    >
                      <Close fontSize="small" />
                    </IconButton>
                  </InputAdornment>
                ) : null,
              },
            }}
          />
        </Box>

        {/* FILTRO POR TIPO DE TRÁMITE */}
        <Box
          sx={{
            gridColumn: {
              xs: "1 / -1",
              sm: "span 1",
              md: "span 5",
            },
          }}
        >
          <FormControl size="small" fullWidth sx={inputFocusSx}>
            <InputLabel id="filtro-tipo-tramite-label">Tipo de trámite</InputLabel>
            <Select
              labelId="filtro-tipo-tramite-label"
              label="Tipo de trámite"
              value={filters.tipo_tramite_id}
              onChange={(e) => onChangeFilter("tipo_tramite_id", e.target.value)}
            >
              <MenuItem value="TODOS">Todos los tipos de trámite</MenuItem>
              {tiposTramite.map((tipo) => (
                <MenuItem key={tipo.id} value={String(tipo.id)}>
                  {tipo.prefijo_folio} — {tipo.nombre}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* FILTRO POR ESTATUS */}
        <Box
          sx={{
            gridColumn: {
              xs: "1 / -1",
              sm: "span 1",
              md: "span 4",
            },
          }}
        >
          <FormControl size="small" fullWidth sx={inputFocusSx}>
            <InputLabel id="filtro-estatus-label">Estatus</InputLabel>
            <Select
              labelId="filtro-estatus-label"
              label="Estatus"
              value={filters.estatus}
              onChange={(e) => onChangeFilter("estatus", e.target.value)}
            >
              <MenuItem value="TODOS">Todos los estatus</MenuItem>
              {ESTATUS_TRAMITE_LIST.map((est) => (
                <MenuItem key={est} value={est}>
                  {ESTATUS_TRAMITE_META[est].label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* FECHA DESDE */}
        <Box
          sx={{
            gridColumn: {
              xs: "1 / -1",
              sm: "span 1",
              md: "span 4",
            },
          }}
        >
          <TextField
            size="small"
            fullWidth
            type="date"
            label="Desde"
            value={filters.fecha_desde}
            onChange={(e) => onChangeFilter("fecha_desde", e.target.value)}
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: { max: filters.fecha_hasta || undefined },
            }}
            sx={inputFocusSx}
          />
        </Box>

        {/* FECHA HASTA */}
        <Box
          sx={{
            gridColumn: {
              xs: "1 / -1",
              sm: "span 1",
              md: "span 4",
            },
          }}
        >
          <TextField
            size="small"
            fullWidth
            type="date"
            label="Hasta"
            value={filters.fecha_hasta}
            onChange={(e) => onChangeFilter("fecha_hasta", e.target.value)}
            slotProps={{
              inputLabel: { shrink: true },
              htmlInput: { min: filters.fecha_desde || undefined },
            }}
            sx={inputFocusSx}
          />
        </Box>
      </Box>

      {activeCount > 0 && (
        <Box
          sx={{
            mt: 1.75,
            pt: 1.5,
            borderTop: "1px solid #F3F4F6",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Chip
            size="small"
            label={`${activeCount} ${
              activeCount === 1 ? "filtro activo" : "filtros activos"
            }`}
            sx={{
              bgcolor: "#F4F1FC",
              color: "#4E38A4",
              fontWeight: 700,
              border: "1px solid #E5DFF8",
            }}
          />

          <Button
            size="small"
            startIcon={<FilterAltOffOutlined />}
            onClick={onResetFilters}
            sx={{
              color: "#4E38A4",
              textTransform: "none",
              fontWeight: 700,
            }}
          >
            Restablecer filtros
          </Button>
        </Box>
      )}
    </Paper>
  );
}
