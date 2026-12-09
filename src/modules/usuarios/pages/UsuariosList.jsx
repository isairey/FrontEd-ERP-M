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
  Person,
  Edit,
  Delete,
  Visibility,
  Badge,
  Security,
} from "@mui/icons-material";

const usuarios = [
  {
    id: 1,
    nombre: "Juan Pérez",
    correo: "juan@municipio.gob.mx",
    rol: "Administrador",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "María López",
    correo: "maria@municipio.gob.mx",
    rol: "Tesorería",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Carlos Ruiz",
    correo: "carlos@municipio.gob.mx",
    rol: "Catastro",
    estado: "Activo",
  },
  {
    id: 4,
    nombre: "Ana Martínez",
    correo: "ana@municipio.gob.mx",
    rol: "RH",
    estado: "Activo",
  },
  {
    id: 5,
    nombre: "José Hernández",
    correo: "jose@municipio.gob.mx",
    rol: "Consulta",
    estado: "Activo",
  },
  {
    id: 6,
    nombre: "Daniel Cruz",
    correo: "daniel@municipio.gob.mx",
    rol: "Secretario",
    estado: "Activo",
  },
];

export default function UsuariosList() {
  return (
    <Box>
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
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
            Usuarios
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Administración de usuarios del sistema
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            bgcolor: "#4E38A4",

            textTransform: "none",

            borderRadius: 3,

            px: 3,

            fontWeight: 700,

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Nuevo Usuario
        </Button>
      </Box>

      {/* KPIs */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(3, minmax(0,1fr))",
          gap: 3,
          mb: 4,
        }}
      >
        {[
          {
            titulo: "Usuarios",
            valor: "27",
          },
          {
            titulo: "Roles",
            valor: "6",
          },
          {
            titulo: "Activos",
            valor: "27",
          },
        ].map((item) => (
          <Paper
            key={item.titulo}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              color="#6B7280"
            >
              {item.titulo}
            </Typography>

            <Typography
              sx={{
                mt: 1,
                fontWeight: 800,
                fontSize: "2rem",
                color: "#111827",
              }}
            >
              {item.valor}
            </Typography>
          </Paper>
        ))}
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
          placeholder="Buscar usuario..."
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

    gridTemplateColumns: {
      xs: "1fr",
      md: "repeat(2, 1fr)",
      xl: "repeat(3, 1fr)",
    },

    gap: 4,
  }}
>
        {usuarios.map((usuario) => (
          <Paper
            key={usuario.id}
            elevation={0}
            sx={{
              height: 500,

              p: 5,

              borderRadius: 5,

              border: "1px solid #E5E7EB",

              display: "flex",

              flexDirection: "column",

              transition:
                "all .25s ease",

              "&:hover": {
                borderColor: "#4E38A4",

                boxShadow:
                  "0 20px 40px rgba(17,24,39,.06)",
              },
            }}
          >
            {/* HEADER */}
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
                <Person />
              </Avatar>

              <Chip
                label={usuario.estado}
                sx={{
                  bgcolor: "#F1EEFF",
                  color: "#4E38A4",
                  fontWeight: 600,
                }}
              />
            </Box>

            {/* INFO */}
            <Box mt={4}>
              <Typography
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {usuario.nombre}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color: "#6B7280",
                  lineHeight: 1.8,
                }}
              >
                Usuario registrado dentro
                del sistema ERP Municipal.
              </Typography>
            </Box>

            {/* CORREO */}
            <Box mt={4}>
              <Typography
                sx={{
                  fontSize: ".85rem",
                  color: "#9CA3AF",
                }}
              >
                Correo electrónico
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color: "#111827",
                  fontWeight: 600,
                }}
              >
                {usuario.correo}
              </Typography>
            </Box>

            {/* ROL */}
            <Box
              sx={{
                mt: 3,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Security />

              <Typography
                color="#6B7280"
              >
                {usuario.rol}
              </Typography>
            </Box>

            {/* EMPLEADO */}
            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Badge />

              <Typography
                color="#6B7280"
              >
                Cuenta activa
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