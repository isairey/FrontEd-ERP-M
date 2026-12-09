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
  Description,
  Visibility,
  Edit,
  Delete,
  CalendarMonth,
  Business,
} from "@mui/icons-material";

const oficios = [
  {
    id: 1,
    numero: "OF-001-2026",
    asunto: "Solicitud de Información",
    dependencia: "Tesorería",
    fecha: "07/12/2026",
    estado: "Enviado",
  },
  {
    id: 2,
    numero: "OF-002-2026",
    asunto: "Actualización Catastral",
    dependencia: "Catastro",
    fecha: "06/12/2026",
    estado: "Pendiente",
  },
  {
    id: 3,
    numero: "OF-003-2026",
    asunto: "Solicitud de Recursos",
    dependencia: "Obras Públicas",
    fecha: "05/12/2026",
    estado: "Enviado",
  },
  {
    id: 4,
    numero: "OF-004-2026",
    asunto: "Autorización de Personal",
    dependencia: "RH",
    fecha: "04/12/2026",
    estado: "Pendiente",
  },
  {
    id: 5,
    numero: "OF-005-2026",
    asunto: "Reporte Mensual",
    dependencia: "Secretaría",
    fecha: "03/12/2026",
    estado: "Enviado",
  },
  {
    id: 6,
    numero: "OF-006-2026",
    asunto: "Informe Administrativo",
    dependencia: "Protección Civil",
    fecha: "02/12/2026",
    estado: "Enviado",
  },
];

export default function OficiosList() {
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
            Oficios
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Administración de oficios municipales
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            bgcolor: "#4E38A4",
            borderRadius: 3,
            px: 3,
            textTransform: "none",
            fontWeight: 700,

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Nuevo Oficio
        </Button>
      </Box>

      {/* KPIs */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: 3,
          mb: 4,
        }}
      >
        {[
          {
            titulo: "Oficios",
            valor: "2,350",
          },
          {
            titulo: "Pendientes",
            valor: "148",
          },
          {
            titulo: "Enviados",
            valor: "2,202",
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
            <Typography color="#6B7280">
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
          placeholder="Buscar oficio..."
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
        {oficios.map((oficio) => (
          <Paper
            key={oficio.id}
            elevation={0}
            sx={{
              minHeight: 380,

              p: 4,

              borderRadius: 5,

              border: "1px solid #E5E7EB",

              display: "flex",
              flexDirection: "column",

              transition: "all .25s ease",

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
                <Description />
              </Avatar>

              <Chip
                label={oficio.estado}
                sx={{
                  bgcolor: "#F1EEFF",
                  color: "#4E38A4",
                  fontWeight: 600,
                }}
              />
            </Box>

            {/* INFORMACIÓN */}
            <Box mt={4}>
              <Typography
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {oficio.numero}
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  color: "#6B7280",
                  lineHeight: 1.8,
                }}
              >
                {oficio.asunto}
              </Typography>
            </Box>

            {/* DEPENDENCIA */}
            <Box
              sx={{
                mt: 4,
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Business />

              <Typography
                color="#6B7280"
              >
                {oficio.dependencia}
              </Typography>
            </Box>

            {/* FECHA */}
            <Box
              sx={{
                mt: 2,
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <CalendarMonth />

              <Typography
                color="#6B7280"
              >
                {oficio.fecha}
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