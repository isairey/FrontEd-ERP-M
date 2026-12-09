import { useState } from "react";

import {
  Box,
  Paper,
  Avatar,
  Typography,
  Button,
  Divider,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import {
  Edit,
  Badge,
  Email,
  Security,
  Business,
} from "@mui/icons-material";

export default function ProfileView() {
  const [open, setOpen] =
    useState(false);

  const [profile, setProfile] =
    useState({
      nombre:
        "Administrador General",

      correo:
        "administrador@municipio.gob.mx",

      rol: "Administrador",

      dependencia:
        "Dirección de Tecnologías de la Información",
    });

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSave = () => {
    setOpen(false);
  };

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
          Información de la cuenta del usuario
        </Typography>
      </Box>

      {/* PERFIL */}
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
          {profile.nombre.charAt(0)}
        </Avatar>

        <Box sx={{ flex: 1 }}>
          <Typography
            sx={{
              fontSize: "1.5rem",
              fontWeight: 700,
              color: "#111827",
            }}
          >
            {profile.nombre}
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            {profile.correo}
          </Typography>

          <Typography
            sx={{
              mt: 0.5,
              color: "#9CA3AF",
            }}
          >
            {profile.dependencia}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Edit />}
          onClick={handleOpen}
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
            value={profile.nombre}
            disabled
            fullWidth
          />

          <TextField
            label="Correo"
            value={profile.correo}
            disabled
            fullWidth
          />

          <TextField
            label="Rol"
            value={profile.rol}
            disabled
            fullWidth
          />

          <TextField
            label="Dependencia"
            value={
              profile.dependencia
            }
            disabled
            fullWidth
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

            <Typography fontWeight={700}>
              Usuario
            </Typography>

            <Typography color="#6B7280">
              {profile.rol}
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

            <Typography fontWeight={700}>
              Correo
            </Typography>

            <Typography color="#6B7280">
              Institucional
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

            <Typography fontWeight={700}>
              Seguridad
            </Typography>

            <Typography color="#6B7280">
              Acceso total
            </Typography>
          </Paper>
        </Box>

        <Divider sx={{ my: 4 }} />

        {/* DEPENDENCIA */}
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
            <Typography fontWeight={700}>
              Dependencia
            </Typography>

            <Typography color="#6B7280">
              {profile.dependencia}
            </Typography>
          </Box>
        </Box>
      </Paper>

      {/* MODAL */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Editar Perfil
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              mt: 2,

              display: "flex",

              flexDirection:
                "column",

              gap: 3,
            }}
          >
            <TextField
              label="Nombre"

              value={profile.nombre}

              onChange={(e) =>
                setProfile({
                  ...profile,
                  nombre:
                    e.target.value,
                })
              }
            />

            <TextField
              label="Correo"

              value={profile.correo}

              onChange={(e) =>
                setProfile({
                  ...profile,
                  correo:
                    e.target.value,
                })
              }
            />

            <TextField
              label="Dependencia"

              value={
                profile.dependencia
              }

              onChange={(e) =>
                setProfile({
                  ...profile,
                  dependencia:
                    e.target.value,
                })
              }
            />
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            p: 3,
          }}
        >
          <Button
            onClick={handleClose}
          >
            Cancelar
          </Button>

          <Button
            variant="contained"

            onClick={handleSave}

            sx={{
              bgcolor: "#4E38A4",

              "&:hover": {
                bgcolor: "#402C8B",
              },
            }}
          >
            Guardar Cambios
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}