import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  MenuItem,
} from "@mui/material";

import {
  Settings,
  Security,
  Notifications,
  Palette,
} from "@mui/icons-material";

export default function SettingsView() {
  return (
    <Box>
      {/* HEADER */}
      <Box sx={{ mb: 4 }}>
        <Typography
          sx={{
            fontSize: "2.2rem",
            fontWeight: 800,
            color: "#111827",
          }}
        >
         
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: "#6B7280",
          }}
        >
          Configuración general del sistema ERP
        </Typography>
      </Box>

      {/* CONFIGURACIÓN GENERAL */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,

          borderRadius: 5,

          border: "1px solid #E5E7EB",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
          }}
        >
          <Settings
            sx={{
              color: "#4E38A4",
            }}
          />

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "1.1rem",
            }}
          >
            Configuración General
          </Typography>
        </Box>

        <Box
          sx={{
            display: "grid",

            gridTemplateColumns: {
              xs: "1fr",
              md: "1fr 1fr",
            },

            gap: 3,
          }}
        >
          <TextField
            fullWidth
            label="Nombre del Municipio"
            defaultValue="Heroica Ciudad de Tlaxiaco"
          />

          <TextField
            fullWidth
            label="Versión del Sistema"
            defaultValue="1.0.0"
            disabled
          />

          <TextField
            fullWidth
            label="Dominio"
            defaultValue="erp.tlaxiaco.gob.mx"
          />

          <TextField
            select
            fullWidth
            label="Idioma"
            defaultValue="es"
          >
            <MenuItem value="es">
              Español
            </MenuItem>

            <MenuItem value="en">
              Inglés
            </MenuItem>
          </TextField>
        </Box>
      </Paper>

      {/* SEGURIDAD */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,

          borderRadius: 5,

          border: "1px solid #E5E7EB",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
          }}
        >
          <Security
            sx={{
              color: "#4E38A4",
            }}
          />

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "1.1rem",
            }}
          >
            Seguridad
          </Typography>
        </Box>

        <FormControlLabel
          control={
            <Switch defaultChecked />
          }
          label="Autenticación de dos factores"
        />

        <FormControlLabel
          control={
            <Switch defaultChecked />
          }
          label="Bloqueo automático de sesión"
        />

        <FormControlLabel
          control={<Switch />}
          label="Permitir acceso externo"
        />
      </Paper>

      {/* NOTIFICACIONES */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,

          borderRadius: 5,

          border: "1px solid #E5E7EB",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
          }}
        >
          <Notifications
            sx={{
              color: "#4E38A4",
            }}
          />

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "1.1rem",
            }}
          >
            Notificaciones
          </Typography>
        </Box>

        <FormControlLabel
          control={
            <Switch defaultChecked />
          }
          label="Recibir notificaciones del sistema"
        />

        <FormControlLabel
          control={
            <Switch defaultChecked />
          }
          label="Notificaciones de movimientos"
        />

        <FormControlLabel
          control={<Switch />}
          label="Notificaciones por correo"
        />
      </Paper>

      {/* APARIENCIA */}
      <Paper
        elevation={0}
        sx={{
          p: 4,

          borderRadius: 5,

          border: "1px solid #E5E7EB",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 3,
          }}
        >
          <Palette
            sx={{
              color: "#4E38A4",
            }}
          />

          <Typography
            sx={{
              fontWeight: 700,
              fontSize: "1.1rem",
            }}
          >
            Apariencia
          </Typography>
        </Box>

        <FormControlLabel
          control={<Switch />}
          label="Modo oscuro"
        />

        <Divider sx={{ my: 3 }} />

        <Button
          variant="contained"
          sx={{
            bgcolor: "#4E38A4",

            textTransform: "none",

            borderRadius: 3,

            px: 4,

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Guardar Configuración
        </Button>
      </Paper>
    </Box>
  );
}