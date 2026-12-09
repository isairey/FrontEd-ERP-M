import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
} from "@mui/material";

import {
  Visibility,
  VisibilityOff,
  Person,
  Lock,
} from "@mui/icons-material";

export default function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    setLoading(true);

    setTimeout(() => {
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#FAFAFC",
        display: "flex",
      }}
    >
      {/* PANEL IZQUIERDO */}
      <Box
        sx={{
          width: "55%",
          backgroundColor: "#1F2937",
          color: "#FFFFFF",

          display: {
            xs: "none",
            lg: "flex",
          },

          flexDirection: "column",
          justifyContent: "center",

          px: 10,
        }}
      >
        <Typography
          sx={{
            color: "#6E56CF",
            fontWeight: 700,
            letterSpacing: 2,
            fontSize: ".85rem",
            mb: 4,
          }}
        >
          ERP MUNICIPAL
        </Typography>

        <Typography
          sx={{
            fontSize: "5rem",
            lineHeight: 0.9,
            fontWeight: 900,
            letterSpacing: "-5px",
            color: "#FFFFFF",
          }}
        >
          Gestión
        </Typography>

        <Typography
          sx={{
            fontSize: "5rem",
            lineHeight: 0.9,
            fontWeight: 900,
            letterSpacing: "-5px",
            color: "#6E56CF",
          }}
        >
          Inteligente
        </Typography>

        <Typography
          sx={{
            mt: 5,
            maxWidth: 540,
            color: "#9CA3AF",
            fontSize: "1.05rem",
            lineHeight: 1.9,
          }}
        >
          Plataforma integral para la administración
          municipal. Centraliza procesos, dependencias,
          tesorería, recursos humanos, oficios y gestión
          institucional desde una sola herramienta.
        </Typography>

        <Box
          sx={{
            mt: 8,
            display: "flex",
            gap: 6,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: "2rem",
                fontWeight: 800,
              }}
            >
              18
            </Typography>

            <Typography
              sx={{
                color: "#9CA3AF",
              }}
            >
              Dependencias
            </Typography>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: "2rem",
                fontWeight: 800,
              }}
            >
              620
            </Typography>

            <Typography
              sx={{
                color: "#9CA3AF",
              }}
            >
              Empleados
            </Typography>
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: "2rem",
                fontWeight: 800,
              }}
            >
              24/7
            </Typography>

            <Typography
              sx={{
                color: "#9CA3AF",
              }}
            >
              Operación
            </Typography>
          </Box>
        </Box>

        <Typography
          sx={{
            mt: 8,
            color: "#6B7280",
          }}
        >
          Heroica Ciudad de Tlaxiaco
        </Typography>
      </Box>

      {/* LOGIN */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 6,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 480,

            p: 6,

            borderRadius: 5,

            backgroundColor: "#FFFFFF",

            border:
              "1px solid #E5E7EB",

            boxShadow:
              "0 10px 30px rgba(17,24,39,.06)",
          }}
        >
          <Typography
            sx={{
              fontSize: "2.5rem",
              fontWeight: 800,
              letterSpacing: "-2px",
              color: "#111827",
            }}
          >
            Bienvenido
          </Typography>

          <Typography
            sx={{
              mt: 1,
              mb: 5,
              color: "#6B7280",
            }}
          >
            Inicia sesión con tus credenciales.
          </Typography>

          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              label="Usuario"
              margin="normal"
              required
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  backgroundColor: "#FAFAFC",
                },
              }}
            />

            <TextField
              fullWidth
              label="Contraseña"
              margin="normal"
              required
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock />
                  </InputAdornment>
                ),

                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                    >
                      {showPassword ? (
                        <VisibilityOff />
                      ) : (
                        <Visibility />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 3,
                  backgroundColor: "#FAFAFC",
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              disabled={loading}
              variant="contained"
              sx={{
                mt: 4,
                height: 56,

                borderRadius: 3,

                backgroundColor: "#4e38a4",

                fontWeight: 700,

                textTransform: "none",

                boxShadow: "none",

                "&:hover": {
                  backgroundColor: "#4e38a4",
                  boxShadow: "none",
                },
              }}
            >
              {loading
                ? "Ingresando..."
                : "Ingresar al sistema"}
            </Button>
          </form>

          <Typography
            sx={{
              mt: 4,
              textAlign: "center",
              color: "#9CA3AF",
              fontSize: ".85rem",
            }}
          >
            Ayuntamiento Municipal · ERP v1.0
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}