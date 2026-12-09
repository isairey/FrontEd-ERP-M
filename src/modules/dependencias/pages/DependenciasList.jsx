import { useState } from "react";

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
} from "@mui/material";

import {
  Search,
  Add,
  Apartment,
  People,
  Edit,
  Visibility,
} from "@mui/icons-material";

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

export default function DependenciasList() {
  const [dependencias, setDependencias] =
    useState(dependenciasIniciales);

  const [search, setSearch] =
    useState("");

  const [open, setOpen] =
    useState(false);

  const [form, setForm] =
    useState({
      nombre: "",
      responsable: "",
      empleados: "",
    });

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);

    setForm({
      nombre: "",
      responsable: "",
      empleados: "",
    });
  };

  const handleCreate = () => {
    if (
      !form.nombre.trim() ||
      !form.responsable.trim()
    ) {
      return;
    }

    const nuevaDependencia = {
      id: Date.now(),
      nombre: form.nombre,
      responsable: form.responsable,
      empleados:
        Number(form.empleados) || 0,
      estado: "Activa",
    };

    setDependencias((prev) => [
      nuevaDependencia,
      ...prev,
    ]);

    handleClose();
  };

  const dependenciasFiltradas =
    dependencias.filter((dep) =>
      dep.nombre
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  return (
    <Box>
      {/* HEADER */}
      <Box
        sx={{
          mb: 4,
          display: "flex",
          justifyContent:
            "space-between",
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
            
          </Typography>

          <Typography
            sx={{
              mt: 1,
              color: "#6B7280",
            }}
          >
            Administración de
            dependencias municipales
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

            "&:hover": {
              bgcolor: "#402C8B",
            },
          }}
        >
          Nueva Dependencia
        </Button>
      </Box>

      {/* KPIS */}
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
            border: "1px solid #E5E7EB",
            borderRadius: 4,
          }}
        >
          <Typography
            color="#6B7280"
          >
            Dependencias
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
            }}
          >
            {dependencias.length}
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #E5E7EB",
            borderRadius: 4,
          }}
        >
          <Typography
            color="#6B7280"
          >
            Empleados
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
            }}
          >
            {dependencias.reduce(
              (acc, dep) =>
                acc + dep.empleados,
              0
            )}
          </Typography>
        </Paper>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            border: "1px solid #E5E7EB",
            borderRadius: 4,
          }}
        >
          <Typography
            color="#6B7280"
          >
            Activas
          </Typography>

          <Typography
            sx={{
              mt: 1,
              fontSize: "2rem",
              fontWeight: 800,
              color: "#4E38A4",
            }}
          >
            {dependencias.length}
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
          placeholder="Buscar dependencia..."
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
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
        {dependenciasFiltradas.map(
          (dep) => (
            <Paper
              key={dep.id}
              elevation={0}
              sx={{
                minHeight: 410,

                p: 4,

                display: "flex",

                flexDirection:
                  "column",

                borderRadius: 5,

                border:
                  "1px solid #E5E7EB",

                transition:
                  "all .25s ease",

                "&:hover": {
                  borderColor:
                    "#4E38A4",

                  transform:
                    "translateY(-3px)",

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
                    bgcolor:
                      "#4E38A4",

                    width: 64,
                    height: 64,
                  }}
                >
                  <Apartment />
                </Avatar>

                <Chip
                  label={
                    dep.estado
                  }
                  sx={{
                    bgcolor:
                      "#F1EEFF",

                    color:
                      "#4E38A4",

                    fontWeight: 600,
                  }}
                />
              </Box>

              <Box mt={4}>
                <Typography
                  sx={{
                    fontSize:
                      "1.25rem",

                    fontWeight: 700,

                    color:
                      "#111827",
                  }}
                >
                  {dep.nombre}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                    color:
                      "#6B7280",
                  }}
                >
                  Dependencia
                  registrada dentro
                  del ERP Municipal.
                </Typography>
              </Box>

              <Box mt={4}>
                <Typography
                  sx={{
                    color:
                      "#9CA3AF",

                    fontSize:
                      ".85rem",
                  }}
                >
                  Responsable
                </Typography>

                <Typography
                  sx={{
                    mt: 1,

                    fontWeight: 600,
                  }}
                >
                  {
                    dep.responsable
                  }
                </Typography>
              </Box>

              <Box
                sx={{
                  mt: 3,

                  display:
                    "flex",

                  gap: 1,

                  alignItems:
                    "center",
                }}
              >
                <People />

                <Typography color="#6B7280">
                  {
                    dep.empleados
                  }{" "}
                  empleados
                </Typography>
              </Box>

              <Box
                sx={{
                  mt: "auto",

                  display:
                    "flex",

                  gap: 2,

                  pt: 4,
                }}
              >
                <IconButton>
                  <Visibility />
                </IconButton>

                <IconButton>
                  <Edit />
                </IconButton>
              </Box>
            </Paper>
          )
        )}
      </Box>

      {/* MODAL */}
      <Dialog
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          Nueva Dependencia
        </DialogTitle>

        <DialogContent>
          <Box
            sx={{
              mt: 2,

              display: "flex",

              flexDirection:
                "column",

              gap: 3,
            }}
          >
            <TextField
              label="Nombre"

              value={form.nombre}

              onChange={(e) =>
                setForm({
                  ...form,
                  nombre:
                    e.target
                      .value,
                })
              }
            />

            <TextField
              label="Responsable"

              value={
                form.responsable
              }

              onChange={(e) =>
                setForm({
                  ...form,
                  responsable:
                    e.target
                      .value,
                })
              }
            />

            <TextField
              type="number"

              label="Empleados"

              value={
                form.empleados
              }

              onChange={(e) =>
                setForm({
                  ...form,
                  empleados:
                    e.target
                      .value,
                })
              }
            />
          </Box>
        </DialogContent>

        <DialogActions
          sx={{ p: 3 }}
        >
          <Button
            onClick={
              handleClose
            }
          >
            Cancelar
          </Button>

          <Button
            variant="contained"
            onClick={
              handleCreate
            }
            sx={{
              bgcolor:
                "#4E38A4",

              "&:hover": {
                bgcolor:
                  "#402C8B",
              },
            }}
          >
            Guardar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}