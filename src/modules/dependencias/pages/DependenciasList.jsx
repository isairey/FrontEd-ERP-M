
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Avatar,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
} from "@mui/material";

import {
  Search,
  Add,
  Apartment,
  People,
  Edit,
  Visibility,
  Close,
} from "@mui/icons-material";

// ======================================================
// DATOS INICIALES
// ======================================================

const dependenciasIniciales = [
  {
    id: 1,
    nombre: "Tesorería Municipal",
    responsable: "Juan Pérez",
    empleados: 18,
    estado: "Activa",
  },
  {
    id: 2,
    nombre: "Catastro",
    responsable: "María López",
    empleados: 12,
    estado: "Activa",
  },
  {
    id: 3,
    nombre: "Obras Públicas",
    responsable: "Carlos Ruiz",
    empleados: 27,
    estado: "Activa",
  },
  {
    id: 4,
    nombre: "Recursos Humanos",
    responsable: "Ana Martínez",
    empleados: 9,
    estado: "Activa",
  },
  {
    id: 5,
    nombre: "Protección Civil",
    responsable: "José Hernández",
    empleados: 14,
    estado: "Activa",
  },
  {
    id: 6,
    nombre: "Secretaría Municipal",
    responsable: "Daniel Cruz",
    empleados: 7,
    estado: "Activa",
  },
];

const STORAGE_KEY = "erp_dependencias";

const formularioInicial = {
  nombre: "",
  responsable: "",
  empleados: "",
};

// ======================================================
// DEPENDENCIAS LIST
// ======================================================

export default function DependenciasList() {
  const navigate = useNavigate();

  // ESTADOS

  const [dependencias, setDependencias] = useState(() => {
    try {
      const guardadas = localStorage.getItem(STORAGE_KEY);

      return guardadas
        ? JSON.parse(guardadas)
        : dependenciasIniciales;
    } catch (error) {
      console.error("Error al cargar dependencias:", error);
      return dependenciasIniciales;
    }
  });

  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const [form, setForm] = useState(formularioInicial);
  const [errors, setErrors] = useState({});

  // ==================================================
  // GUARDAR DATOS
  // ==================================================

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(dependencias)
      );
    } catch (error) {
      console.error("Error al guardar dependencias:", error);
    }
  }, [dependencias]);

  // ==================================================
  // INDICADORES
  // ==================================================

  const totalDependencias = dependencias.length;

  const totalEmpleados = dependencias.reduce(
    (total, dep) => total + Number(dep.empleados || 0),
    0
  );

  const totalActivas = dependencias.filter(
    (dep) => dep.estado === "Activa"
  ).length;

  // ==================================================
  // BUSCADOR
  // ==================================================

  const dependenciasFiltradas = useMemo(() => {
    const termino = search.trim().toLowerCase();

    if (!termino) return dependencias;

    return dependencias.filter((dep) =>
      [dep.nombre, dep.responsable, dep.estado].some(
        (valor) =>
          String(valor || "").toLowerCase().includes(termino)
      )
    );
  }, [dependencias, search]);

  // ==================================================
  // MODAL
  // ==================================================

  const handleOpen = () => {
    setForm(formularioInicial);
    setErrors({});
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setForm(formularioInicial);
    setErrors({});
  };

  // ==================================================
  // FORMULARIO
  // ==================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio.";
    }

    if (!form.responsable.trim()) {
      newErrors.responsable = "El responsable es obligatorio.";
    }

    if (
      form.empleados !== "" &&
      (!Number.isInteger(Number(form.empleados)) ||
        Number(form.empleados) < 0)
    ) {
      newErrors.empleados = "Ingresa un número entero válido.";
    }

    const existe = dependencias.some(
      (dep) =>
        dep.nombre.toLowerCase() ===
        form.nombre.trim().toLowerCase()
    );

    if (existe) {
      newErrors.nombre = "Esta dependencia ya está registrada.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // ==================================================
  // CREAR DEPENDENCIA
  // ==================================================

  const handleCreate = () => {
    if (!validateForm()) return;

    const nuevaDependencia = {
      id: Date.now(),
      nombre: form.nombre.trim(),
      responsable: form.responsable.trim(),
      empleados: Number(form.empleados) || 0,
      estado: "Activa",
    };

    setDependencias((prev) => [
      nuevaDependencia,
      ...prev,
    ]);

    handleClose();
  };

  // ==================================================
  // NAVEGACIÓN
  // ==================================================

  const handleView = (id) => {
    navigate(`/dependenciasview/${id}`);
  };

  const handleEdit = (id) => {
    navigate(`/dependenciasedit/${id}/editar`);
  };

  // ==================================================
  // RENDER
  // ==================================================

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
              fontSize: { xs: "1.7rem", md: "2.2rem" },
              fontWeight: 800,
              color: "#111827",
              letterSpacing: "-0.8px",
            }}
          >
            Dependencias
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
              fontSize: "0.95rem",
            }}
          >
            Administración de dependencias municipales
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpen}
          sx={{
            bgcolor: "#4E38A4",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 3,
            px: 3,
            height: 48,
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#402C8B",
              boxShadow: "0 6px 16px rgba(78,56,164,0.2)",
            },
          }}
        >
          Nueva Dependencia
        </Button>
      </Box>

      {/* INDICADORES */}

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          gap: 3,
          mb: 4,
        }}
      >
        {[
          {
            label: "Dependencias registradas",
            value: totalDependencias,
            icon: <Apartment />,
            bg: "#F1EEFF",
            color: "#4E38A4",
          },
          {
            label: "Empleados registrados",
            value: totalEmpleados,
            icon: <People />,
            bg: "#E8F4FF",
            color: "#2878C7",
          },
          {
            label: "Dependencias activas",
            value: totalActivas,
            icon: <Apartment />,
            bg: "#E9F8EF",
            color: "#249653",
          },
        ].map((item) => (
          <Paper
            key={item.label}
            elevation={0}
            sx={{
              p: 3,
              border: "1px solid #E5E7EB",
              borderRadius: 4,
            }}
          >
            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Typography color="#6B7280" fontSize="0.9rem">
                  {item.label}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "#111827",
                  }}
                >
                  {item.value}
                </Typography>
              </Box>

              <Avatar
                sx={{
                  bgcolor: item.bg,
                  color: item.color,
                  width: 52,
                  height: 52,
                }}
              >
                {item.icon}
              </Avatar>
            </Box>
          </Paper>
        ))}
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
          placeholder="Buscar por nombre, responsable o estado..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search sx={{ color: "#9CA3AF" }} />
              </InputAdornment>
            ),
            endAdornment: search && (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={() => setSearch("")}
                  aria-label="Limpiar búsqueda"
                >
                  <Close fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 3,
            },
          }}
        />
      </Paper>

      {/* DIRECTORIO */}

      <Box
        sx={{
          mb: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Typography
          sx={{
            fontWeight: 700,
            color: "#111827",
            fontSize: "1.1rem",
          }}
        >
          Directorio de dependencias
        </Typography>

        <Typography color="#6B7280" fontSize="0.85rem">
          {dependenciasFiltradas.length} resultados
        </Typography>
      </Box>

      {/* TARJETAS */}

      {dependenciasFiltradas.length > 0 ? (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "repeat(2, minmax(0, 1fr))",
              xl: "repeat(3, minmax(0, 1fr))",
            },
            gap: 3,
          }}
        >
          {dependenciasFiltradas.map((dep) => (
            <Paper
              key={dep.id}
              elevation={0}
              sx={{
                minHeight: 340,
                p: 3,
                display: "flex",
                flexDirection: "column",
                borderRadius: 4,
                border: "1px solid #E5E7EB",
                transition: "all .25s ease",
                "&:hover": {
                  borderColor: "#C9BDF4",
                  transform: "translateY(-3px)",
                  boxShadow: "0 16px 35px rgba(17,24,39,.06)",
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
                    bgcolor: "#F1EEFF",
                    color: "#4E38A4",
                    width: 58,
                    height: 58,
                  }}
                >
                  <Apartment />
                </Avatar>

                <Chip
                  label={dep.estado}
                  size="small"
                  sx={{
                    bgcolor:
                      dep.estado === "Activa" ? "#E9F8EF" : "#FEECEC",
                    color:
                      dep.estado === "Activa" ? "#249653" : "#D14343",
                    fontWeight: 700,
                    borderRadius: 2,
                  }}
                />
              </Box>

              <Box mt={3}>
                <Typography
                  sx={{
                    fontSize: "1.2rem",
                    fontWeight: 800,
                    color: "#111827",
                  }}
                >
                  {dep.nombre}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    color: "#6B7280",
                    fontSize: "0.88rem",
                    lineHeight: 1.6,
                  }}
                >
                  Dependencia registrada dentro del ERP Municipal.
                </Typography>
              </Box>

              <Box mt={3}>
                <Typography
                  sx={{
                    color: "#9CA3AF",
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                  }}
                >
                  Responsable
                </Typography>

                <Typography
                  sx={{
                    mt: 0.7,
                    fontWeight: 700,
                    color: "#374151",
                  }}
                >
                  {dep.responsable}
                </Typography>
              </Box>

              <Box
                sx={{
                  mt: 2,
                  display: "flex",
                  gap: 1,
                  alignItems: "center",
                  color: "#6B7280",
                }}
              >
                <People fontSize="small" />

                <Typography fontSize="0.9rem">
                  {dep.empleados} empleados
                </Typography>
              </Box>

              {/* ACCIONES */}

              <Box
                sx={{
                  mt: "auto",
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 1,
                  pt: 3,
                  borderTop: "1px solid #F3F4F6",
                }}
              >
                <Tooltip title="Visualizar dependencia">
                  <IconButton
                    onClick={() => handleView(dep.id)}
                    aria-label={`Visualizar ${dep.nombre}`}
                    sx={{
                      color: "#4E38A4",
                      bgcolor: "#F5F2FF",
                      borderRadius: 2,
                      "&:hover": {
                        bgcolor: "#EAE4FF",
                      },
                    }}
                  >
                    <Visibility />
                  </IconButton>
                </Tooltip>

                <Tooltip title="Editar dependencia">
                  <IconButton
                    onClick={() => handleEdit(dep.id)}
                    aria-label={`Editar ${dep.nombre}`}
                    sx={{
                      color: "#2878C7",
                      bgcolor: "#EFF7FF",
                      borderRadius: 2,
                      "&:hover": {
                        bgcolor: "#DCEEFF",
                      },
                    }}
                  >
                    <Edit />
                  </IconButton>
                </Tooltip>
              </Box>
            </Paper>
          ))}
        </Box>
      ) : (
        <Paper
          elevation={0}
          sx={{
            py: 7,
            px: 3,
            textAlign: "center",
            border: "1px dashed #D1D5DB",
            borderRadius: 4,
          }}
        >
          <Avatar
            sx={{
              width: 64,
              height: 64,
              mx: "auto",
              mb: 2,
              bgcolor: "#F1EEFF",
              color: "#4E38A4",
            }}
          >
            <Apartment fontSize="large" />
          </Avatar>

          <Typography
            sx={{
              fontWeight: 800,
              fontSize: "1.15rem",
              color: "#111827",
            }}
          >
            No se encontraron dependencias
          </Typography>

          <Typography sx={{ mt: 1, color: "#6B7280" }}>
            {search
              ? "Intenta con otro término de búsqueda."
              : "Todavía no hay dependencias registradas."}
          </Typography>

          {!search && (
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleOpen}
              sx={{
                mt: 3,
                bgcolor: "#4E38A4",
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 3,
              }}
            >
              Registrar dependencia
            </Button>
          )}
        </Paper>
      )}

      {/* MODAL NUEVA DEPENDENCIA */}

      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle
          sx={{
            fontWeight: 800,
            color: "#111827",
            pb: 1,
          }}
        >
          Nueva Dependencia

          <Typography
            sx={{
              mt: 0.5,
              fontSize: "0.85rem",
              color: "#6B7280",
              fontWeight: 400,
            }}
          >
            Registra una nueva dependencia municipal.
          </Typography>
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              mt: 2,
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            <TextField
              fullWidth
              required
              name="nombre"
              label="Nombre de la dependencia"
              placeholder="Ej. Dirección de Finanzas"
              value={form.nombre}
              onChange={handleChange}
              error={Boolean(errors.nombre)}
              helperText={errors.nombre}
            />

            <TextField
              fullWidth
              required
              name="responsable"
              label="Responsable"
              placeholder="Nombre del responsable"
              value={form.responsable}
              onChange={handleChange}
              error={Boolean(errors.responsable)}
              helperText={errors.responsable}
            />

            <TextField
              fullWidth
              name="empleados"
              label="Número de empleados"
              type="number"
              placeholder="Ej. 15"
              value={form.empleados}
              onChange={handleChange}
              error={Boolean(errors.empleados)}
              helperText={
                errors.empleados || "Ingresa la cantidad de empleados."
              }
              inputProps={{
                min: 0,
                step: 1,
              }}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ p: 3, pt: 1, gap: 1 }}>
          <Button
            onClick={handleClose}
            sx={{
              color: "#6B7280",
              textTransform: "none",
              fontWeight: 600,
            }}
          >
            Cancelar
          </Button>

          <Button
            variant="contained"
            onClick={handleCreate}
            sx={{
              bgcolor: "#4E38A4",
              textTransform: "none",
              fontWeight: 700,
              px: 3,
              borderRadius: 2,
              boxShadow: "none",
              "&:hover": {
                bgcolor: "#402C8B",
              },
            }}
          >
            Guardar dependencia
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
