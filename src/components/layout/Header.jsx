import {
  Box,
  Typography,
  Avatar,
  IconButton,
  Badge,
} from "@mui/material";

import {
  NotificationsNone,
  Search,
  KeyboardArrowDown,
} from "@mui/icons-material";

export default function Header() {
  const fecha = new Date().toLocaleDateString(
    "es-MX",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <Box
      sx={{
        height: 80,

        px: 4,

        display: "flex",

        alignItems: "center",

        justifyContent:
          "space-between",

        backgroundColor: "#FFFFFF",

        borderBottom:
          "1px solid #E5E7EB",
      }}
    >
      {/* IZQUIERDA */}
      <Box>
        <Typography
          sx={{
            fontSize: "1.5rem",
            fontWeight: 700,

            color: "#111827",

            lineHeight: 1,
          }}
        >
          Dashboard
        </Typography>

        <Typography
          sx={{
            mt: 0.5,

            color: "#6B7280",

            fontSize: ".85rem",
          }}
        >
          {fecha}
        </Typography>
      </Box>

      {/* DERECHA */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        {/* BUSCADOR */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",

            px: 2,

            height: 42,

            width: 260,

            borderRadius: 2,

            backgroundColor:
              "#F3F4F6",

            color: "#9CA3AF",
          }}
        >
          <Search
            sx={{
              fontSize: 20,
              mr: 1,
            }}
          />

          <Typography
            sx={{
              fontSize: ".9rem",
            }}
          >
            Buscar...
          </Typography>
        </Box>

        {/* NOTIFICACIONES */}
        <IconButton
          sx={{
            width: 42,
            height: 42,

            border:
              "1px solid #E5E7EB",

            color: "#374151",
          }}
        >
          <Badge
            badgeContent={3}
            sx={{
              "& .MuiBadge-badge": {
                backgroundColor:
                  "#4E38A4",

                color: "#FFFFFF",
              },
            }}
          >
            <NotificationsNone />
          </Badge>
        </IconButton>

        {/* USUARIO */}
        <Box
          sx={{
            display: "flex",

            alignItems: "center",

            gap: 1.5,

            pl: 2,

            borderLeft:
              "1px solid #E5E7EB",

            cursor: "pointer",
          }}
        >
          <Avatar
            sx={{
              bgcolor: "#4E38A4",

              width: 42,

              height: 42,

              fontWeight: 700,
            }}
          >
            A
          </Avatar>

          <Box>
            <Typography
              sx={{
                fontWeight: 700,

                fontSize: ".92rem",

                color: "#111827",
              }}
            >
              Administrador
            </Typography>

            <Typography
              sx={{
                fontSize: ".8rem",

                color: "#6B7280",
              }}
            >
              Dirección de TI
            </Typography>
          </Box>

          <KeyboardArrowDown
            sx={{
              color: "#9CA3AF",
            }}
          />
        </Box>
      </Box>
    </Box>
  );
}