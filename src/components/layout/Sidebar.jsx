import { NavLink } from "react-router-dom";

import {
  Box,
  Typography,
  Divider,
} from "@mui/material";

import {
  Dashboard,
  Apartment,
  Groups,
  People,
  Shield,
  AttachEmail,
  Assignment,
  AccountBalance,
  Engineering,
} from "@mui/icons-material";

const menu = [
  {
    title: "PRINCIPAL",
    items: [
      {
        icon: <Dashboard />,
        label: "Dashboard",
        path: "/dashboard",
      },
    ],
  },

  {
    title: "GESTIÓN",
    items: [
      {
        icon: <Apartment />,
        label: "Dependencias",
        path: "/dependencias",
      },
      {
        icon: <Groups />,
        label: "Ciudadanos",
        path: "/ciudadanos",
      },
      {
        icon: <Assignment />,
        label: "Trámites y Constancias",
        path: "/tramites",
      },
      {
        icon: <AttachEmail />,
        label: "Oficios",
        path: "/oficios",
      },
    ],
  },

  {
    title: "ADMINISTRACIÓN",
    items: [
      {
        icon: <People />,
        label: "Usuarios",
        path: "/usuarios",
      },
      {
        icon: <Shield />,
        label: "Roles",
        path: "/roles",
      },
    ],
  },

  {
    title: "OPERACIÓN",
    items: [
      {
        icon: <AccountBalance />,
        label: "Tesorería",
        path: "/tesoreria",
      },
      {
        icon: <Engineering />,
        label: "Recursos Humanos",
        path: "/rh",
      },
    ],
  },
];

export default function Sidebar() {
  return (
    <Box
      sx={{
        width: 320,
        minHeight: "100vh",
        backgroundColor: "#FFFFFF",
        borderRight: "1px solid #E5E7EB",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          px: 4,
          pt: 5,
          pb: 4,
        }}
      >
        <Typography
          sx={{
            fontSize: "1.8rem",
            fontWeight: 800,
            letterSpacing: "-1px",
            color: "#111827",
          }}
        >
          ERP Municipal
        </Typography>

        <Typography
          sx={{
            mt: 1,
            color: "#6B7280",
            fontSize: ".9rem",
          }}
        >
          Heroica Ciudad de Tlaxiaco
        </Typography>
      </Box>

      <Divider />

      {/* CONTENIDO */}
      <Box
        sx={{
          flex: 1,
          py: 4,
          px: 3,
          overflowY: "auto",
        }}
      >
        {menu.map((group) => (
          <Box
            key={group.title}
            sx={{
              mb: 5,
            }}
          >
            <Typography
              sx={{
                mb: 2.5,
                px: 2,

                color: "#9CA3AF",

                fontSize: ".75rem",

                fontWeight: 700,

                letterSpacing: 1.2,
              }}
            >
              {group.title}
            </Typography>

            {group.items.map((item) => (
              <NavLink
                key={item.label}
                to={item.path}
                style={({ isActive }) => ({
                  display: "flex",

                  alignItems: "center",

                  gap: "16px",

                  textDecoration: "none",

                  padding: "14px 18px",

                  borderRadius: "14px",

                  marginBottom: "10px",

                  backgroundColor: isActive
                    ? "#F1EEFF"
                    : "transparent",

                  color: isActive
                    ? "#4E38A4"
                    : "#374151",

                  fontWeight: 600,
                })}
              >
                {item.icon}

                <span>{item.label}</span>
              </NavLink>
            ))}
          </Box>
        ))}
      </Box>

      {/* FOOTER VACÍO */}
      <Box
        sx={{
          height: 30,
        }}
      />
    </Box>
  );
}