import {
  Box,
  Typography,
  Paper,
  Avatar,
  Chip,
  Button,
  Divider,
  IconButton,
} from "@mui/material";

import {
  NotificationsActive,
  MarkEmailRead,
  Delete,
  Circle,
} from "@mui/icons-material";

const notifications = [
  {
    id: 1,
    title: "Nuevo oficio registrado",
    description:
      "Se registró el oficio OF-001-2026 en Tesorería.",
    date: "Hace 5 min",
    unread: true,
  },
  {
    id: 2,
    title: "Nuevo ciudadano agregado",
    description:
      "Se agregó un nuevo ciudadano al padrón municipal.",
    date: "Hace 15 min",
    unread: true,
  },
  {
    id: 3,
    title: "Actualización de dependencia",
    description:
      "Se modificó la información de Obras Públicas.",
    date: "Hace 1 hora",
    unread: false,
  },
  {
    id: 4,
    title: "Movimiento en Tesorería",
    description:
      "Se registró un nuevo ingreso por concepto de predial.",
    date: "Hace 2 horas",
    unread: false,
  },
  {
    id: 5,
    title: "Nuevo empleado",
    description:
      "Recursos Humanos incorporó un nuevo empleado.",
    date: "Hoy",
    unread: false,
  },
];

export default function NotificationsList() {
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
            Notificaciones
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Actividad reciente del sistema
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<MarkEmailRead />}
          sx={{
            bgcolor: "#4E38A4",

            textTransform: "none",

            borderRadius: 3,

            fontWeight: 700,

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Marcar todo como leído
        </Button>
      </Box>

      {/* LISTA */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 5,

          border: "1px solid #E5E7EB",

          overflow: "hidden",
        }}
      >
        {notifications.map(
          (notification, index) => (
            <Box key={notification.id}>
              <Box
                sx={{
                  p: 3,

                  display: "flex",

                  alignItems: "center",

                  gap: 3,

                  transition:
                    "all .2s ease",

                  "&:hover": {
                    backgroundColor:
                      "#F9FAFB",
                  },
                }}
              >
                <Avatar
                  sx={{
                    bgcolor:
                      "#F1EEFF",

                    color:
                      "#4E38A4",

                    width: 50,

                    height: 50,
                  }}
                >
                  <NotificationsActive />
                </Avatar>

                <Box
                  sx={{
                    flex: 1,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems:
                        "center",
                      gap: 1,
                    }}
                  >
                    {notification.unread && (
                      <Circle
                        sx={{
                          color:
                            "#4E38A4",

                          fontSize: 10,
                        }}
                      />
                    )}

                    <Typography
                      sx={{
                        fontWeight: 700,

                        color:
                          "#111827",
                      }}
                    >
                      {
                        notification.title
                      }
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      mt: 0.6,

                      color:
                        "#6B7280",
                    }}
                  >
                    {
                      notification.description
                    }
                  </Typography>
                </Box>

                <Box
                  sx={{
                    textAlign:
                      "right",
                  }}
                >
                  <Chip
                    size="small"
                    label={
                      notification.date
                    }
                    sx={{
                      mb: 1,
                    }}
                  />

                  <Box>
                    <IconButton
                      size="small"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                </Box>
              </Box>

              {index <
                notifications.length -
                  1 && <Divider />}
            </Box>
          )
        )}
      </Paper>
    </Box>
  );
}