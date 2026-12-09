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
  AccountBalance,
  Visibility,
  Edit,
  Delete,
  TrendingUp,
  AttachMoney,
} from "@mui/icons-material";

const movimientos = [
  {
    id: 1,
    concepto: "Cobro Predial",
    monto: "$125,000",
    tipo: "Ingreso",
    fecha: "07/12/2026",
  },
  {
    id: 2,
    concepto: "Pago de Nómina",
    monto: "$89,500",
    tipo: "Egreso",
    fecha: "06/12/2026",
  },
  {
    id: 3,
    concepto: "Licencias Comerciales",
    monto: "$42,300",
    tipo: "Ingreso",
    fecha: "05/12/2026",
  },
  {
    id: 4,
    concepto: "Material de Oficina",
    monto: "$12,750",
    tipo: "Egreso",
    fecha: "04/12/2026",
  },
  {
    id: 5,
    concepto: "Participaciones Estatales",
    monto: "$350,000",
    tipo: "Ingreso",
    fecha: "03/12/2026",
  },
  {
    id: 6,
    concepto: "Combustible",
    monto: "$18,900",
    tipo: "Egreso",
    fecha: "02/12/2026",
  },
];

export default function TesoreriaList() {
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
            Tesorería
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Administración financiera municipal
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            bgcolor: "#4E38A4",
            borderRadius: 3,
            textTransform: "none",
            fontWeight: 700,

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Nuevo Movimiento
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
        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E5E7EB",
          }}
        >
          <Typography color="#6B7280">
            Ingresos
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
              color: "#111827",
            }}
          >
            $517,300
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E5E7EB",
          }}
        >
          <Typography color="#6B7280">
            Egresos
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
              color: "#111827",
            }}
          >
            $121,150
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            borderRadius: 4,
            border: "1px solid #E5E7EB",
          }}
        >
          <Typography color="#6B7280">
            Balance
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
              color: "#4E38A4",
            }}
          >
            $396,150
          </Typography>
        </Paper>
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
          placeholder="Buscar movimiento..."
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
        {movimientos.map((movimiento) => (
          <Paper
            key={movimiento.id}
            elevation={0}
            sx={{
              minHeight: 380,
              p: 4,
              borderRadius: 5,
              border: "1px solid #E5E7EB",

              display: "flex",
              flexDirection: "column",

              transition: ".25s",

              "&:hover": {
                borderColor: "#4E38A4",
                boxShadow:
                  "0 20px 40px rgba(17,24,39,.06)",
              },
            }}
          >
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
                <AccountBalance />
              </Avatar>

              <Chip
                label={movimiento.tipo}
                sx={{
                  bgcolor:
                    movimiento.tipo === "Ingreso"
                      ? "#EEFDF3"
                      : "#FEF2F2",

                  color:
                    movimiento.tipo === "Ingreso"
                      ? "#16A34A"
                      : "#DC2626",

                  fontWeight: 600,
                }}
              />
            </Box>

            <Box mt={4}>
              <Typography
                sx={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#111827",
                }}
              >
                {movimiento.concepto}
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color: "#6B7280",
                }}
              >
                Movimiento financiero registrado
                en el sistema.
              </Typography>
            </Box>

            <Box mt={4}>
              <Typography
                sx={{
                  color: "#9CA3AF",
                  fontSize: ".85rem",
                }}
              >
                Monto
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  fontSize: "1.8rem",
                  fontWeight: 800,
                  color: "#111827",
                }}
              >
                {movimiento.monto}
              </Typography>
            </Box>

            <Box
              sx={{
                mt: 3,
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <AttachMoney />

              <Typography color="#6B7280">
                Movimiento financiero
              </Typography>
            </Box>

            <Box
              sx={{
                mt: 2,
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <TrendingUp />

              <Typography color="#6B7280">
                {movimiento.fecha}
              </Typography>
            </Box>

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
                }}
              >
                <Visibility />
              </IconButton>

              <IconButton
                sx={{
                  bgcolor: "#F3F4F6",
                }}
              >
                <Edit />
              </IconButton>

              <IconButton
                sx={{
                  bgcolor: "#F3F4F6",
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