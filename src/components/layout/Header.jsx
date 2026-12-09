import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Typography,
  Avatar,
  IconButton,
  Badge,
  Menu,
  MenuItem,
  Divider,
  TextField,
  InputAdornment,
} from "@mui/material";

import {
  NotificationsNone,
  Search,
  KeyboardArrowDown,
  Person,
  Settings,
  Logout,
} from "@mui/icons-material";

export default function Header() {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] =
    useState(null);

  const [search, setSearch] =
    useState("");

  const open = Boolean(anchorEl);

  const handleOpenMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleCloseMenu();

    navigate("/");
  };

  const handleSearch = (event) => {
    if (event.key === "Enter") {
      const value = search.trim();

      if (!value) return;

      navigate(
        `/buscar?q=${encodeURIComponent(
          value
        )}`
      );
    }
  };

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
          ERP Municipal
        </Typography>

        <Typography
          sx={{
            mt: 0.5,
            color: "#6B7280",
            fontSize: ".85rem",
            textTransform: "capitalize",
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
        <TextField
          size="small"
          placeholder="Buscar..."

          value={search}

          onChange={(e) =>
            setSearch(e.target.value)
          }

          onKeyDown={handleSearch}

          sx={{
            width: 320,

            "& .MuiOutlinedInput-root": {
              backgroundColor:
                "#F3F4F6",

              borderRadius: 2,

              "& fieldset": {
                border: "none",
              },
            },
          }}

          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search
                  sx={{
                    color: "#6B7280",
                  }}
                />
              </InputAdornment>
            ),
          }}
        />

        {/* NOTIFICACIONES */}
        <IconButton
          onClick={() =>
            navigate("/notificaciones")
          }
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
          onClick={handleOpenMenu}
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

        {/* MENÚ */}
        <Menu
          anchorEl={anchorEl}
          open={open}
          onClose={handleCloseMenu}
          PaperProps={{
            sx: {
              mt: 1,

              minWidth: 220,

              borderRadius: 3,

              border:
                "1px solid #E5E7EB",
            },
          }}
        >
          <MenuItem
            onClick={() => {
              navigate("/perfil");
              handleCloseMenu();
            }}
          >
            <Person sx={{ mr: 1 }} />
            Mi Perfil
          </MenuItem>

          <MenuItem
            onClick={() => {
              navigate(
                "/configuracion"
              );

              handleCloseMenu();
            }}
          >
            <Settings
              sx={{ mr: 1 }}
            />
            Configuración
          </MenuItem>

          <Divider />

          <MenuItem
            onClick={handleLogout}
          >
            <Logout sx={{ mr: 1 }} />
            Cerrar Sesión
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}