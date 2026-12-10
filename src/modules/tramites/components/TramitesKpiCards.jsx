import { Avatar, Box, Paper, Skeleton, Typography } from "@mui/material";
import {
  AssignmentOutlined,
  CheckCircleOutlined,
  HourglassEmptyOutlined,
  VerifiedOutlined,
} from "@mui/icons-material";

/**
 * Tarjetas KPI superiores con conteo por estado (RF20).
 * Distribución responsiva: 4 columnas en escritorio (`md+`), 2 en tableta (`sm`), 1 en móvil (`xs`).
 * @param {{
 *   kpis: { total: number, pendientes: number, en_revision_autorizados: number, completados: number },
 *   loading?: boolean,
 *   activeStatusFilter?: string,
 *   onSelectFilter?: (estatus: string) => void
 * }} props
 */
export default function TramitesKpiCards({
  kpis,
  loading = false,
  activeStatusFilter = "TODOS",
  onSelectFilter,
}) {
  const cards = [
    {
      key: "TODOS",
      label: "Total registrados",
      subtitle: "Solicitudes del periodo",
      value: kpis?.total ?? 0,
      icon: <AssignmentOutlined fontSize="small" />,
      iconBg: "#F4F1FC",
      iconColor: "#4E38A4",
      accent: "#4E38A4",
    },
    {
      key: "PENDIENTE",
      label: "Pendientes",
      subtitle: "En espera de atención o caja",
      value: kpis?.pendientes ?? 0,
      icon: <HourglassEmptyOutlined fontSize="small" />,
      iconBg: "#FEF3C7",
      iconColor: "#B45309",
      accent: "#D97706",
    },
    {
      key: "AUTORIZADO",
      label: "En revisión / Autorizados",
      subtitle: "Listos para firma o cotejo",
      value: kpis?.en_revision_autorizados ?? 0,
      icon: <VerifiedOutlined fontSize="small" />,
      iconBg: "#E0F2FE",
      iconColor: "#0369A1",
      accent: "#0284C7",
    },
    {
      key: "COMPLETADO",
      label: "Completados",
      subtitle: "Constancias expedidas",
      value: kpis?.completados ?? 0,
      icon: <CheckCircleOutlined fontSize="small" />,
      iconBg: "#ECFDF5",
      iconColor: "#047857",
      accent: "#059669",
    },
  ];

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, minmax(0, 1fr))",
          md: "repeat(4, minmax(0, 1fr))",
        },
        gap: 2,
        mb: 2.5,
      }}
    >
      {cards.map((card) => {
        const selected = activeStatusFilter === card.key;

        return (
          <Paper
            key={card.key}
            elevation={0}
            onClick={() => onSelectFilter && onSelectFilter(card.key)}
            sx={{
              p: { xs: 2, lg: 2.25 },
              borderRadius: 3.5,
              backgroundColor: "#FFFFFF",
              border: selected
                ? `2px solid ${card.accent}`
                : "1px solid #E5E7EB",
              cursor: onSelectFilter ? "pointer" : "default",
              transition: "all 0.2s ease",
              minWidth: 0,
              "&:hover": onSelectFilter
                ? {
                    borderColor: card.accent,
                    boxShadow: "0 8px 20px rgba(17, 24, 39, 0.05)",
                    transform: "translateY(-2px)",
                  }
                : undefined,
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 1.5,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    color: "#6B7280",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    lineHeight: 1.25,
                  }}
                >
                  {card.label}
                </Typography>

                {loading ? (
                  <Skeleton variant="text" width={56} height={40} sx={{ mt: 0.4 }} />
                ) : (
                  <Typography
                    sx={{
                      mt: 0.6,
                      fontSize: { xs: "1.65rem", lg: "1.85rem" },
                      lineHeight: 1.1,
                      fontWeight: 800,
                      color: "#111827",
                    }}
                  >
                    {card.value}
                  </Typography>
                )}

                <Typography
                  sx={{
                    mt: 0.5,
                    color: "#9CA3AF",
                    fontSize: "0.75rem",
                  }}
                >
                  {card.subtitle}
                </Typography>
              </Box>

              <Avatar
                sx={{
                  bgcolor: card.iconBg,
                  color: card.iconColor,
                  width: 42,
                  height: 42,
                  borderRadius: 2.5,
                  flexShrink: 0,
                }}
              >
                {card.icon}
              </Avatar>
            </Box>
          </Paper>
        );
      })}
    </Box>
  );
}
