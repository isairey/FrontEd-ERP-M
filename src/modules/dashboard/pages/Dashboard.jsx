import {
  Box,
  Grid,
  Paper,
  Typography,
  Divider,
  Chip,
} from "@mui/material";

export default function Dashboard() {
  return (
    <Box>
      {/* HERO */}
      <Paper
        elevation={0}
        sx={{
          p: 5,
          mb: 4,
          borderRadius: 4,
          border: "1px solid #E5E7EB",
          backgroundColor: "#FFFFFF",
        }}
      >
        <Typography
          sx={{
            fontSize: "2.5rem",
            fontWeight: 700,
            color: "#2C313A",
            mb: 1,
          }}
        >
          Buenos días, Administrador
        </Typography>

        <Typography
          sx={{
            color: "#64748B",
            fontSize: "1rem",
          }}
        >
          Centro de Control Municipal
        </Typography>

        <Divider sx={{ my: 3 }} />

        <Typography
          sx={{
            color: "#475569",
            maxWidth: "900px",
            lineHeight: 1.8,
          }}
        >
          Bienvenido al Sistema Integral de Gestión
          Municipal. Desde este panel podrá supervisar
          la operación institucional, monitorear áreas
          estratégicas y dar seguimiento a los trámites,
          servicios y recursos del Ayuntamiento.
        </Typography>
      </Paper>

      {/* INDICADORES */}
      <Grid container spacing={3}>
        {[
          {
            titulo: "Ciudadanos Registrados",
            valor: "42,581",
          },
          {
            titulo: "Dependencias",
            valor: "18",
          },
          {
            titulo: "Empleados Activos",
            valor: "620",
          },
          {
            titulo: "Oficios Pendientes",
            valor: "23",
          },
        ].map((item) => (
          <Grid
            item
            xs={12}
            md={3}
            key={item.titulo}
          >
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderLeft:
                  "5px solid #184D47",
                borderRadius: 3,
                border:
                  "1px solid #E5E7EB",
                height: "100%",
              }}
            >
              <Typography
                sx={{
                  color: "#64748B",
                  fontSize: ".9rem",
                }}
              >
                {item.titulo}
              </Typography>

              <Typography
                sx={{
                  fontSize: "2rem",
                  fontWeight: 700,
                  color: "#2C313A",
                  mt: 1,
                }}
              >
                {item.valor}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* CONTENIDO */}
      <Grid
        container
        spacing={3}
        sx={{ mt: 1 }}
      >
        {/* ACTIVIDAD */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              variant="h6"
              fontWeight="700"
              color="#2C313A"
            >
              Actividad Institucional
            </Typography>

            <Typography
              sx={{
                color: "#64748B",
                mt: 1,
                mb: 3,
              }}
            >
              Últimos movimientos registrados.
            </Typography>

            <Divider />

            {[
              {
                hora: "09:15",
                texto:
                  "Presidencia registró un nuevo oficio.",
              },
              {
                hora: "10:20",
                texto:
                  "Tesorería actualizó el presupuesto anual.",
              },
              {
                hora: "11:05",
                texto:
                  "Recursos Humanos incorporó personal.",
              },
              {
                hora: "12:30",
                texto:
                  "Catastro actualizó información predial.",
              },
              {
                hora: "14:10",
                texto:
                  "Obras Públicas registró un avance.",
              },
            ].map((item, index) => (
              <Box
                key={index}
                sx={{
                  py: 3,
                  borderBottom:
                    "1px solid #F1F5F9",
                }}
              >
                <Typography
                  sx={{
                    fontWeight: 600,
                    color: "#184D47",
                  }}
                >
                  {item.hora}
                </Typography>

                <Typography
                  sx={{
                    color: "#475569",
                  }}
                >
                  {item.texto}
                </Typography>
              </Box>
            ))}
          </Paper>
        </Grid>

        {/* ESTADO SISTEMA */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              border: "1px solid #E5E7EB",
            }}
          >
            <Typography
              variant="h6"
              fontWeight="700"
              mb={3}
            >
              Estado del Sistema
            </Typography>

            <Box
              display="flex"
              flexDirection="column"
              gap={2}
            >
              <Chip
                label="Sistema Operativo"
                sx={{
                  justifyContent:
                    "flex-start",
                  bgcolor: "#EEF7F1",
                  color: "#184D47",
                }}
              />

              <Chip
                label="Base de Datos Conectada"
                sx={{
                  justifyContent:
                    "flex-start",
                  bgcolor: "#EEF7F1",
                  color: "#184D47",
                }}
              />

              <Chip
                label="Respaldo Correcto"
                sx={{
                  justifyContent:
                    "flex-start",
                  bgcolor: "#EEF7F1",
                  color: "#184D47",
                }}
              />

              <Chip
                label="Seguridad Activa"
                sx={{
                  justifyContent:
                    "flex-start",
                  bgcolor: "#EEF7F1",
                  color: "#184D47",
                }}
              />
            </Box>

            <Divider sx={{ my: 4 }} />

            <Typography
              fontWeight="700"
              gutterBottom
            >
              Resumen Financiero
            </Typography>

            <Box
              display="flex"
              justifyContent="space-between"
              mb={2}
            >
              <Typography>
                Ingresos
              </Typography>

              <Typography
                fontWeight="700"
                color="#184D47"
              >
                $15,820,000
              </Typography>
            </Box>

            <Box
              display="flex"
              justifyContent="space-between"
              mb={2}
            >
              <Typography>
                Egresos
              </Typography>

              <Typography
                fontWeight="700"
                color="#2C313A"
              >
                $8,420,000
              </Typography>
            </Box>

            <Box
              display="flex"
              justifyContent="space-between"
            >
              <Typography>
                Balance
              </Typography>

              <Typography
                fontWeight="700"
                color="#184D47"
              >
                $7,400,000
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* DEPENDENCIAS */}
      <Paper
        elevation={0}
        sx={{
          mt: 4,
          p: 4,
          borderRadius: 4,
          border: "1px solid #E5E7EB",
        }}
      >
        <Typography
          variant="h6"
          fontWeight="700"
        >
          Dependencias Municipales
        </Typography>

        <Typography
          sx={{
            color: "#64748B",
            mt: 1,
            mb: 4,
          }}
        >
          Áreas con mayor actividad administrativa.
        </Typography>

        <Grid container spacing={2}>
          {[
            "Presidencia",
            "Tesorería",
            "Catastro",
            "Obras Públicas",
            "Recursos Humanos",
            "Protección Civil",
          ].map((item) => (
            <Grid
              item
              xs={12}
              md={4}
              key={item}
            >
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  border:
                    "1px solid #E5E7EB",
                  borderRadius: 3,
                }}
              >
                <Typography
                  fontWeight="600"
                >
                  {item}
                </Typography>

                <Typography
                  sx={{
                    color: "#64748B",
                    mt: 1,
                  }}
                >
                  Operando correctamente
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
}