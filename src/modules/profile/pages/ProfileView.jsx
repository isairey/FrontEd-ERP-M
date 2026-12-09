import {
  Box,
  Paper,
  Avatar,
  Typography,
  Button,
  Divider,
  TextField,
} from "@mui/material";

import {
  Edit,
  Badge,
  Email,
  Security,
  Business,
} from "@mui/icons-material";

export default function ProfileView() {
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
          Mi Perfil
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: "#6B7280",
          }}
        >
          Información de la cuenta del usuario
        </Typography>
      </Box>

      {/* CABECERA DEL PERFIL */}
      <Paper
        elevation={0}
        sx={{
          p: 4,
          mb: 4,

          borderRadius: 5,

          border: "1px solid #E5E7EB",

          display: "flex",

          alignItems: "center",

          gap: 3,
        }}
      >
        <Avatar
          sx={{
            width: 90,
            height: 90,

            bgcolor: "#4E38A4",

            fontSize: "2rem",

            fontWeight: 700,
          }}
        >
          A
        </Avatar>

        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#111827",
            }}
          >
            Administrador General
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            administrador@municipio.gob.mx
          </Typography>

          <Typography
            sx={{
              mt: 0.5,
              color: "#9CA3AF",
            }}
          >
            Dirección de Tecnologías de la Información
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Edit />}
          sx={{
            bgcolor: "#4E38A4",

            borderRadius: 3,

            textTransform: "none",

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Editar Perfil
        </Button>
      </Paper>

      {/* INFORMACIÓN */}
      <Paper
        elevation={0}
        sx={{
          p: 4,

          borderRadius: 5,

          border: "1px solid #E5E7EB",
        }}
      >
        <Typography
          sx={{
            fontSize: "1.1rem",
            fontWeight: 700,
            color: "#111827",
            mb: 3,
          }}
        >
          Información General
        </Typography>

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
            label="Nombre Completo"
            value="Administrador General"
            fullWidth
            disabled
          />

          <TextField
            label="Correo"
            value="administrador@municipio.gob.mx"
            fullWidth
            disabled
          />

          <TextField
            label="Rol"
            value="Administrador"
            fullWidth
            disabled
          />

          <TextField
            label="Dependencia"
            value="Dirección de TI"
            fullWidth
            disabled
          />
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* DETALLES */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(3,1fr)",
            },
            gap: 3,
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              bgcolor: "#FAFAFC",
              border: "1px solid #E5E7EB",
            }}
          >
            <Badge
              sx={{
                color: "#4E38A4",
                mb: 2,
              }}
            />

            <Typography
              fontWeight={700}
            >
              Usuario
            </Typography>

            <Typography
              color="#6B7280"
            >
              Administrador
            </Typography>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              bgcolor: "#FAFAFC",
              border: "1px solid #E5E7EB",
            }}
          >
            <Email
              sx={{
                color: "#4E38A4",
                mb: 2,
              }}
            />

            <Typography
              fontWeight={700}
            >
              Correo
            </Typography>

            <Typography
              color="#6B7280"
            >
              institucional
            </Typography>
          </Paper>

          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: 4,
              bgcolor: "#FAFAFC",
              border: "1px solid #E5E7EB",
            }}
          >
            <Security
              sx={{
                color: "#4E38A4",
                mb: 2,
              }}
            />

            <Typography
              fontWeight={700}
            >
              Seguridad
            </Typography>

            <Typography
              color="#6B7280"
            >
              Acceso total
            </Typography>
          </Paper>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* ÁREA */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Business
            sx={{
              color: "#4E38A4",
            }}
          />

          <Box>
            <Typography
              fontWeight={700}
            >
              Dependencia
            </Typography>

            <Typography
              color="#6B7280"
            >
              Dirección de Tecnologías de la Información
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}