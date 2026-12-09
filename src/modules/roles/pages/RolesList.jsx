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
  Shield,
  Edit,
  Visibility,
  Security,
  People,
} from "@mui/icons-material";

const roles = [
  {
    id: 1,
    nombre: "Administrador",
    usuarios: 3,
    permisos: "Acceso total",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Tesorero",
    usuarios: 2,
    permisos: "Tesorería",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Catastro",
    usuarios: 5,
    permisos: "Catastro",
    estado: "Activo",
  },
  {
    id: 4,
    nombre: "Recursos Humanos",
    usuarios: 3,
    permisos: "RH",
    estado: "Activo",
  },
  {
    id: 5,
    nombre: "Secretario",
    usuarios: 2,
    permisos: "Documentación",
    estado: "Activo",
  },
  {
    id: 6,
    nombre: "Consulta",
    usuarios: 12,
    permisos: "Solo lectura",
    estado: "Activo",
  },
];

export default function RolesList() {
  return (
    <Box>
      {/* HEADER */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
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
            Roles
          </Typography>

          <Typography
            sx={{
              color: "#6B7280",
              mt: 1,
            }}
          >
            Administración de roles y permisos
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

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Nuevo Rol
        </Button>
      </Box>

      {/* INDICADORES */}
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
            titulo: "Roles",
            valor: "6",
          },
          {
            titulo: "Usuarios",
            valor: "27",
          },
          {
            titulo: "Activos",
            valor: "6",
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
              sx={{
                color: "#6B7280",
              }}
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
          placeholder="Buscar rol..."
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
            "repeat(3, minmax(0,1fr))",
          gap: 4,
        }}
      >
        {roles.map((rol) => (
          <Paper
            key={rol.id}
            elevation={0}
            sx={{
              height: 510,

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
                <Shield />
              </Avatar>

              <Chip
                label={rol.estado}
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
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {rol.nombre}
              </Typography>

              <Typography
                sx={{
                  color: "#6B7280",
                  mt: 1,
                  lineHeight: 1.8,
                }}
              >
                Rol configurado para el sistema ERP
                Municipal.
              </Typography>
            </Box>

            {/* PERMISOS */}
            <Box mt={4}>
              <Typography
                sx={{
                  fontSize: ".85rem",
                  color: "#9CA3AF",
                }}
              >
                Nivel de acceso
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                {rol.permisos}
              </Typography>
            </Box>

            {/* USUARIOS */}
            <Box
              sx={{
                mt: 3,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <People />
              <Typography
                color="#6B7280"
              >
                {rol.usuarios} usuarios
              </Typography>
            </Box>

            {/* PERMISOS */}
            <Box
              sx={{
                mt: 2,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Security />
              <Typography
                color="#6B7280"
              >
                Permisos asignados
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
            </Box>
          </Paper>
        ))}
      </Box>
    </Box>
  );
}