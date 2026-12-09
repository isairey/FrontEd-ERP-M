import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Avatar,
  Chip,
  IconButton,
} from "@mui/material";

import {
  Search,
  Add,
  Apartment,
  People,
  Edit,
  Visibility,
} from "@mui/icons-material";

const dependencias = [
  {
    id: 1,
    nombre: "Tesorería Municipal",
    responsable: "Juan Pérez",
    empleados: 18,
    estado: "Activa",
  },
  {
    id: 2,
    nombre: "Catastro",
    responsable: "María López",
    empleados: 12,
    estado: "Activa",
  },
  {
    id: 3,
    nombre: "Obras Públicas",
    responsable: "Carlos Ruiz",
    empleados: 27,
    estado: "Activa",
  },
  {
    id: 4,
    nombre: "Recursos Humanos",
    responsable: "Ana Martínez",
    empleados: 9,
    estado: "Activa",
  },
  {
    id: 5,
    nombre: "Protección Civil",
    responsable: "José Hernández",
    empleados: 14,
    estado: "Activa",
  },
  {
    id: 6,
    nombre: "Secretaría Municipal",
    responsable: "Daniel Cruz",
    empleados: 7,
    estado: "Activa",
  },
];

export default function DependenciasList() {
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
            Dependencias
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Administración de dependencias municipales
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            backgroundColor: "#4E38A4",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 3,
            px: 3,
            height: 48,

            "&:hover": {
              backgroundColor: "#402C8B",
            },
          }}
        >
          Nueva Dependencia
        </Button>
      </Box>

      {/* KPIs */}
      <Grid container spacing={3}>
        {[
          {
            titulo: "Dependencias",
            valor: "18",
          },
          {
            titulo: "Empleados",
            valor: "620",
          },
          {
            titulo: "Activas",
            valor: "18",
          },
        ].map((item) => (
          <Grid
            item
            xs={12}
            md={4}
            key={item.titulo}
          >
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: 4,
                border: "1px solid #E5E7EB",
                height: 120,

                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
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
                  fontSize: "2rem",
                  fontWeight: 800,
                  color: "#111827",
                }}
              >
                {item.valor}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* BUSCADOR */}
      <Paper
        elevation={0}
        sx={{
          mt: 4,
          p: 2,
          borderRadius: 4,
          border: "1px solid #E5E7EB",
        }}
      >
        <TextField
          fullWidth
          placeholder="Buscar dependencia..."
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
      <Grid
  container
  spacing={4}
>
  {dependencias.map((dep) => (
    <Grid
      size={{
        xs: 12,
        md: 6,
        lg: 4,
      }}
      key={dep.id}
    >
            <Paper
              elevation={0}
              sx={{
                width: "100%",
                height: 410,

                p: 4,

                display: "flex",
                flexDirection: "column",

                borderRadius: 5,

                border: "1px solid #E5E7EB",

                backgroundColor: "#FFFFFF",

                transition: "all .25s ease",

                "&:hover": {
                  borderColor: "#4E38A4",
                  transform:
                    "translateY(-3px)",
                  boxShadow:
                    "0 20px 40px rgba(17,24,39,.06)",
                },
              }}
            >
              {/* ENCABEZADO */}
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
                  <Apartment />
                </Avatar>

                <Chip
                  label={dep.estado}
                  sx={{
                    backgroundColor:
                      "#F1EEFF",
                    color: "#4E38A4",
                    fontWeight: 600,
                  }}
                />
              </Box>

              {/* NOMBRE */}
              <Box mt={4}>
                <Typography
                  sx={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "#111827",
                  }}
                >
                  {dep.nombre}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    color: "#6B7280",
                    lineHeight: 1.8,
                  }}
                >
                  Dependencia registrada dentro
                  del sistema ERP Municipal.
                </Typography>
              </Box>

              {/* RESPONSABLE */}
              <Box mt={4}>
                <Typography
                  sx={{
                    color: "#9CA3AF",
                    fontSize: ".85rem",
                  }}
                >
                  Responsable
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontWeight: 600,
                    color: "#111827",
                  }}
                >
                  {dep.responsable}
                </Typography>
              </Box>

              {/* EMPLEADOS */}
              <Box
                sx={{
                  mt: 3,
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                }}
              >
                <People
                  sx={{
                    color: "#6B7280",
                  }}
                />

                <Typography
                  sx={{
                    color: "#6B7280",
                  }}
                >
                  {dep.empleados} empleados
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
                    backgroundColor:
                      "#F3F4F6",

                    "&:hover": {
                      backgroundColor:
                        "#E5E7EB",
                    },
                  }}
                >
                  <Visibility />
                </IconButton>

                <IconButton
                  sx={{
                    backgroundColor:
                      "#F3F4F6",

                    "&:hover": {
                      backgroundColor:
                        "#E5E7EB",
                    },
                  }}
                >
                  <Edit />
                </IconButton>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}