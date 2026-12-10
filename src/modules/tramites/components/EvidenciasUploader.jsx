import { useEffect, useMemo, useRef, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Chip,
  IconButton,
  Paper,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  CloudUploadOutlined,
  DeleteOutlined,
  ImageOutlined,
  OpenInNewOutlined,
  PictureAsPdfOutlined,
} from "@mui/icons-material";
import { formatFileSize } from "../types/tramites.types";

const ACCEPTED_MIME_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

/**
 * Componente de carga múltiple drag & drop con validación de tamaño y vista previa (RF22).
 * @param {{
 *   files: File[],
 *   onChange: (nextFiles: File[]) => void,
 *   maxFileSizeMB?: number,
 *   maxFiles?: number
 * }} props
 */
export default function EvidenciasUploader({
  files = [],
  onChange,
  maxFileSizeMB = 5,
  maxFiles = 8,
}) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState("");

  // Genera URLs temporales para previsualización de imágenes y PDFs locales
  const filePreviews = useMemo(
    () =>
      files.map((file) => ({
        file,
        isImage: file.type.startsWith("image/"),
        url: URL.createObjectURL(file),
      })),
    [files]
  );

  useEffect(() => {
    return () => {
      filePreviews.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [filePreviews]);

  const processIncomingFiles = (incomingList) => {
    setUploadError("");
    const incoming = Array.from(incomingList || []);
    if (incoming.length === 0) return;

    const maxBytes = maxFileSizeMB * 1024 * 1024;
    const rejectedMessages = [];
    const validAdditions = [];

    incoming.forEach((candidate) => {
      const duplicate = files.some(
        (existing) =>
          existing.name === candidate.name && existing.size === candidate.size
      );
      if (duplicate) return;

      if (!ACCEPTED_MIME_TYPES.includes(candidate.type)) {
        rejectedMessages.push(
          `"${candidate.name}" tiene un formato no permitido (solo PDF, JPG, PNG o WEBP).`
        );
        return;
      }

      if (candidate.size > maxBytes) {
        rejectedMessages.push(
          `"${candidate.name}" supera el límite máximo de ${maxFileSizeMB} MB.`
        );
        return;
      }

      validAdditions.push(candidate);
    });

    const combined = [...files, ...validAdditions];
    if (combined.length > maxFiles) {
      rejectedMessages.push(`Solo puedes adjuntar hasta ${maxFiles} archivos por trámite.`);
    }

    if (rejectedMessages.length > 0) {
      setUploadError(rejectedMessages.join(" "));
    }

    onChange(combined.slice(0, maxFiles));
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    processIncomingFiles(event.dataTransfer?.files);
  };

  const handleRemoveFile = (indexToRemove) => {
    setUploadError("");
    onChange(files.filter((_, idx) => idx !== indexToRemove));
  };

  return (
    <Box>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        style={{ display: "none" }}
        onChange={(e) => {
          processIncomingFiles(e.target.files);
          e.target.value = "";
        }}
      />

      {/* ZONA DRAG & DROP */}
      <Paper
        elevation={0}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        sx={{
          p: { xs: 2.5, md: 3.5 },
          textAlign: "center",
          borderRadius: 3,
          cursor: "pointer",
          border: isDragging ? "2px dashed #4E38A4" : "1.5px dashed #CBD5E1",
          backgroundColor: isDragging ? "#F4F1FC" : "#FAFAFC",
          transition: "all 0.2s ease",
          "&:hover": {
            borderColor: "#4E38A4",
            backgroundColor: "#F4F1FC",
          },
        }}
      >
        <CloudUploadOutlined sx={{ fontSize: 40, color: "#4E38A4", mb: 1 }} />

        <Typography sx={{ fontWeight: 700, color: "#111827", fontSize: "0.96rem" }}>
          Arrastra aquí documentos soporte o haz clic para seleccionarlos
        </Typography>

        <Typography sx={{ mt: 0.5, color: "#6B7280", fontSize: "0.83rem" }}>
          INE, comprobante de domicilio, acta de nacimiento o croquis · Formatos{" "}
          <strong>PDF, JPG, PNG</strong> (máx. {maxFileSizeMB} MB c/u, hasta {maxFiles}{" "}
          archivos)
        </Typography>

        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            inputRef.current?.click();
          }}
          sx={{
            mt: 2,
            borderColor: "#4E38A4",
            color: "#4E38A4",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2,
            "&:hover": {
              borderColor: "#3F2C88",
              backgroundColor: "#E5DFF8",
            },
          }}
        >
          Seleccionar archivos
        </Button>
      </Paper>

      {uploadError && (
        <Alert
          severity="warning"
          onClose={() => setUploadError("")}
          sx={{ mt: 1.5, borderRadius: 2.5 }}
        >
          {uploadError}
        </Alert>
      )}

      {/* LISTA CON VISTA PREVIA DE ARCHIVOS SELECCIONADOS */}
      {filePreviews.length > 0 && (
        <Box sx={{ mt: 2 }}>
          <Box
            sx={{
              mb: 1,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography sx={{ fontSize: "0.84rem", fontWeight: 700, color: "#374151" }}>
              Evidencias listas para adjuntar ({filePreviews.length}/{maxFiles})
            </Typography>
            <Button
              type="button"
              size="small"
              onClick={() => onChange([])}
              sx={{
                color: "#B91C1C",
                textTransform: "none",
                fontSize: "0.78rem",
                fontWeight: 700,
              }}
            >
              Quitar todos
            </Button>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
              },
              gap: 1.5,
            }}
          >
            {filePreviews.map((item, idx) => (
              <Paper
                key={`${item.file.name}-${idx}`}
                elevation={0}
                sx={{
                  p: 1.5,
                  borderRadius: 2.5,
                  border: "1px solid #E5E7EB",
                  backgroundColor: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                }}
              >
                {item.isImage ? (
                  <Box
                    component="img"
                    src={item.url}
                    alt={item.file.name}
                    sx={{
                      width: 48,
                      height: 48,
                      objectFit: "cover",
                      borderRadius: 2,
                      border: "1px solid #E5E7EB",
                      flexShrink: 0,
                    }}
                  />
                ) : (
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      backgroundColor: "#FEF2F2",
                      color: "#B91C1C",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <PictureAsPdfOutlined />
                  </Box>
                )}

                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography
                    noWrap
                    title={item.file.name}
                    sx={{
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      color: "#111827",
                    }}
                  >
                    {item.file.name}
                  </Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 0.3 }}>
                    <Chip
                      size="small"
                      icon={
                        item.isImage ? (
                          <ImageOutlined sx={{ fontSize: "13px !important" }} />
                        ) : undefined
                      }
                      label={item.isImage ? "Imagen" : "PDF"}
                      sx={{
                        height: 20,
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        bgcolor: "#F4F1FC",
                        color: "#4E38A4",
                      }}
                    />
                    <Typography sx={{ fontSize: "0.76rem", color: "#6B7280" }}>
                      {formatFileSize(item.file.size)}
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: "flex", alignItems: "center", gap: 0.25 }}>
                  <Tooltip title="Previsualizar archivo">
                    <IconButton
                      size="small"
                      component="a"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ color: "#4E38A4" }}
                    >
                      <OpenInNewOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>

                  <Tooltip title="Quitar archivo">
                    <IconButton
                      size="small"
                      onClick={() => handleRemoveFile(idx)}
                      sx={{ color: "#B91C1C" }}
                    >
                      <DeleteOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      )}
    </Box>
  );
}
