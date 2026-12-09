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
  Badge,
  Visibility,
  Edit,
  Delete,
  LocationOn,
} from "@mui/icons-material";

const ciudadanos = [
  {
    id: 1,
    nombre: "Juan Pérez García",
    curp: "PEGJ900101HOCXXX01",
    domicilio: "Centro, Tlaxiaco",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "María López Cruz",
    curp: "LOCM920202MOCXXX02",
    domicilio: "Col. Morelos",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Carlos Hernández Ruiz",
    curp: "HERC930303HOCXXX03",
    domicilio: "Col. Centro",
    estado: "Activo",
  },
  {
    id: 4,
    nombre: "Ana Martínez Luna",
    curp: "MALA950404MOCXXX04",
    domicilio: "Barrio San Diego",
    estado: "Activo",
  },
  {
    id: 5,
    nombre: "José Ramírez Ortiz",
    curp: "RAOJ960505HOCXXX05",
    domicilio: "Barrio San Nicolás",
    estado: "Activo",
  },
  {
    id: 6,
    nombre: "Daniel Cruz Torres",
    curp: "CUTD970606HOCXXX06",
    domicilio: "Col. Benito Juárez",
    estado: "Activo",
  },
];

export default function CiudadanosList() {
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
            Ciudadanos
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Administración del padrón ciudadano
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
          Nuevo Ciudadano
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
            titulo: "Ciudadanos",
            valor: "42,581",
          },
          {
            titulo: "Activos",
            valor: "42,120",
          },
          {
            titulo: "Registros Nuevos",
            valor: "145",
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
                fontSize: "2rem",
                fontWeight: 800,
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
          placeholder="Buscar ciudadano..."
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
        {ciudadanos.map((ciudadano) => (
          <Paper
            key={ciudadano.id}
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
                <Person />
              </Avatar>

              <Chip
                label={ciudadano.estado}
                sx={{
                  bgcolor: "#F1EEFF",
                  color: "#4E38A4",
                  fontWeight: 600,
                }}
              />
            </Box>

            {/* DATOS */}
            <Box mt={4}>
              <Typography
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {ciudadano.nombre}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color: "#6B7280",
                  lineHeight: 1.8,
                }}
              >
                Ciudadano registrado en el
                sistema municipal.
              </Typography>
            </Box>

            {/* CURP */}
            <Box mt={4}>
              <Typography
                sx={{
                  color: "#9CA3AF",
                  fontSize: ".85rem",
                }}
              >
                CURP
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  fontWeight: 600,
                  color: "#111827",
                }}
              >
                {ciudadano.curp}
              </Typography>
            </Box>

            {/* DOMICILIO */}
            <Box
              sx={{
                mt: 3,
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <LocationOn />

              <Typography
                color="#6B7280"
              >
                {ciudadano.domicilio}
              </Typography>
            </Box>

            {/* PADRÓN */}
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
                Registro Municipal
              </Typography>
            </Box>

            {/* BOTONES */}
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