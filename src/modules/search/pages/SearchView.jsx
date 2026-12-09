import { useSearchParams } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  Avatar,
  Chip,
} from "@mui/material";

import {
  Person,
  Apartment,
  Description,
  Shield,
} from "@mui/icons-material";

const resultados = [
  {
    id: 1,
    tipo: "Ciudadano",
    titulo: "Juan Pérez García",
    descripcion: "CURP: PEGJ900101HOCXXX01",
    icono: <Person />,
  },
  {
    id: 2,
    tipo: "Dependencia",
    titulo: "Tesorería Municipal",
    descripcion: "18 empleados registrados",
    icono: <Apartment />,
  },
  {
    id: 3,
    tipo: "Oficio",
    titulo: "OF-001-2026",
    descripcion: "Solicitud de Información",
    icono: <Description />,
  },
  {
    id: 4,
    tipo: "Rol",
    titulo: "Administrador",
    descripcion: "Acceso completo al sistema",
    icono: <Shield />,
  },
  {
    id: 5,
    tipo: "Ciudadano",
    titulo: "María López Cruz",
    descripcion: "Ciudadano registrado",
    icono: <Person />,
  },
];

export default function SearchView() {
  const [searchParams] =
    useSearchParams();

  const query =
    searchParams.get("q") || "";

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
          Mostrando resultados para:
          {" "}
          <strong>{query}</strong>
        </Typography>
      </Box>

      {/* RESULTADOS */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: 5,

          border: "1px solid #E5E7EB",

          overflow: "hidden",
        }}
      >
        {resultados.map(
          (item, index) => (
            <Box
              key={item.id}
              sx={{
                p: 3,

                display: "flex",

                alignItems: "center",

                gap: 2,

                borderBottom:
                  index !==
                  resultados.length - 1
                    ? "1px solid #E5E7EB"
                    : "none",

                transition:
                  ".2s",

                cursor: "pointer",

                "&:hover": {
                  backgroundColor:
                    "#FAFAFC",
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
                {item.icono}
              </Avatar>

              <Box
                sx={{
                  flex: 1,
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 700,

                    color:
                      "#111827",
                  }}
                >
                  {item.titulo}
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,

                    color:
                      "#6B7280",
                  }}
                >
                  {item.descripcion}
                </Typography>
              </Box>

              <Chip
                label={item.tipo}
                sx={{
                  bgcolor:
                    "#F1EEFF",

                  color:
                    "#4E38A4",

                  fontWeight: 600,
                }}
              />
            </Box>
          )
        )}
      </Paper>
    </Box>
  );
}