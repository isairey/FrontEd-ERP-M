import {
  Box,
  Typography,
  Button,
  Paper,
  Avatar,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
} from "@mui/material";

import {
  Add,
  Search,
  Engineering,
  Visibility,
  Edit,
  Delete,
  Work,
  Badge,
  Business,
} from "@mui/icons-material";

const empleados = [
  {
    id: 1,
    nombre: "Juan Pérez",
    puesto: "Director de TI",
    dependencia: "Tecnologías de la Información",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "María López",
    puesto: "Tesorera Municipal",
    dependencia: "Tesorería",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Carlos Ruiz",
    puesto: "Jefe de Catastro",
    dependencia: "Catastro",
    estado: "Activo",
  },
  {
    id: 4,
    nombre: "Ana Martínez",
    puesto: "Analista RH",
    dependencia: "Recursos Humanos",
    estado: "Activo",
  },
  {
    id: 5,
    nombre: "José Hernández",
    puesto: "Secretario Técnico",
    dependencia: "Secretaría Municipal",
    estado: "Activo",
  },
  {
    id: 6,
    nombre: "Daniel Cruz",
    puesto: "Coordinador de Obras",
    dependencia: "Obras Públicas",
    estado: "Activo",
  },
];

export default function RecursosHumanosList() {
  return (
    <Box>
      {/* HEADER */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Box>
          <Typography
            sx={{
              fontSize: "2.2rem",
              fontWeight: 800,
              color: "#111827",
            }}
          >
            Recursos Humanos
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Administración de empleados municipales
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            bgcolor: "#4E38A4",
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 700,

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Nuevo Empleado
        </Button>
      </Box>

      {/* INDICADORES */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: 3,
          mb: 4,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E5E7EB",
          }}
        >
          <Typography color="#6B7280">
            Empleados
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
              color: "#111827",
            }}
          >
            620
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E5E7EB",
          }}
        >
          <Typography color="#6B7280">
            Dependencias
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
              color: "#111827",
            }}
          >
            18
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E5E7EB",
          }}
        >
          <Typography color="#6B7280">
            Activos
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
              color: "#4E38A4",
            }}
          >
            612
          </Typography>
        </Paper>
      </Box>

      {/* BUSCADOR */}
      <Paper
        elevation={0}
        sx={{
          p: 2,
          mb: 4,
          borderRadius: 4,
          border: "1px solid #E5E7EB",
        }}
      >
        <TextField
          fullWidth
          placeholder="Buscar empleado..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      {/* TARJETAS */}
      <Box
        sx={{
          display: "grid",

          gridTemplateColumns:
            "repeat(auto-fit,minmax(380px,1fr))",

          gap: 4,
        }}
      >
        {empleados.map((empleado) => (
          <Paper
            key={empleado.id}
            elevation={0}
            sx={{
              minHeight: 380,

              p: 4,

              borderRadius: 5,

              border: "1px solid #E5E7EB",

              display: "flex",

              flexDirection: "column",

              transition: ".25s",

              "&:hover": {
                borderColor: "#4E38A4",

                boxShadow:
                  "0 20px 40px rgba(17,24,39,.06)",
              },
            }}
          >
            {/* HEADER TARJETA */}
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Avatar
                sx={{
                  bgcolor: "#4E38A4",

                  width: 64,
                  height: 64,
                }}
              >
                <Engineering />
              </Avatar>

              <Chip
                label={empleado.estado}
                sx={{
                  bgcolor: "#F1EEFF",
                  color: "#4E38A4",
                  fontWeight: 600,
                }}
              />
            </Box>

            {/* EMPLEADO */}
            <Box mt={4}>
              <Typography
                sx={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {empleado.nombre}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color: "#6B7280",
                }}
              >
                Empleado registrado en
                Recursos Humanos.
              </Typography>
            </Box>

            {/* PUESTO */}
            <Box mt={4}>
              <Typography
                sx={{
                  color: "#9CA3AF",
                  fontSize: ".85rem",
                }}
              >
                Puesto
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                {empleado.puesto}
              </Typography>
            </Box>

            {/* DEPENDENCIA */}
            <Box
              sx={{
                mt: 3,
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Business />

              <Typography color="#6B7280">
                {empleado.dependencia}
              </Typography>
            </Box>

            {/* RH */}
            <Box
              sx={{
                mt: 2,
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Badge />

              <Typography color="#6B7280">
                Expediente laboral activo
              </Typography>
            </Box>

            {/* ACCIONES */}
            <Box
              sx={{
                mt: "auto",
                pt: 4,

                display: "flex",
                gap: 2,
              }}
            >
              <IconButton
                sx={{
                  bgcolor: "#F3F4F6",

                  "&:hover": {
                    bgcolor: "#E5E7EB",
                  },
                }}
              >
                <Visibility />
              </IconButton>

              <IconButton
                sx={{
                  bgcolor: "#F3F4F6",

                  "&:hover": {
                    bgcolor: "#E5E7EB",
                  },
                }}
              >
                <Edit />
              </IconButton>

              <IconButton
                sx={{
                  bgcolor: "#F3F4F6",

                  "&:hover": {
                    bgcolor: "#E5E7EB",
                  },
                }}
              >
                <Delete />
              </IconButton>
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}