/**
 * Contratos de datos y constantes de dominio para el Módulo 2: Trámites y Constancias.
 * Esquema alineado estrictamente con MySQL `adm_municipal` en `snake_case`.
 */

/**
 * @typedef {'PENDIENTE' | 'EN_REVISION' | 'AUTORIZADO' | 'COMPLETADO' | 'RECHAZADO' | 'CANCELADO'} EstatusTramite
 */

/**
 * @typedef {'ACTIVO' | 'INACTIVO' | 'BAJA' | 'MIGRANTE' | 'FINADO'} EstatusHabitante
 */

/**
 * @typedef {'VIGENTE' | 'PENDIENTE_CANCELACION' | 'CANCELADO' | 'CORREGIDO'} EstatusMovimientoFinanciero
 */

/**
 * @typedef {Object} Persona
 * @property {number} [id]
 * @property {string} [curp]
 * @property {string} nombres
 * @property {string} apellido_paterno
 * @property {string} apellido_materno
 * @property {string} [fecha_nacimiento] - Formato YYYY-MM-DD
 * @property {'H' | 'M'} [sexo]
 * @property {string | null} [telefono]
 * @property {string | null} [correo]
 */

/**
 * @typedef {Object} UsuarioSistema
 * @property {number} id
 * @property {string} username
 * @property {string} [cargo]
 * @property {Pick<Persona, 'nombres' | 'apellido_paterno' | 'apellido_materno'>} persona
 */

/**
 * @typedef {Object} UnidadTerritorial
 * @property {number} id
 * @property {number} entidad_id
 * @property {string} nombre
 * @property {string} tipo - Agencia, Barrio, Colonia, Paraje
 */

/**
 * @typedef {Object} Habitante
 * @property {number} id
 * @property {number} entidad_id
 * @property {number} persona_id
 * @property {number} unidad_territorial_id
 * @property {string} numero_padron
 * @property {EstatusHabitante} estatus
 * @property {boolean} sujeto_obligaciones
 * @property {Persona} [persona]
 * @property {UnidadTerritorial} [unidad_territorial]
 */

/**
 * @typedef {Object} AutoridadPeriodo
 * @property {number} id
 * @property {number} periodo_id
 * @property {number} persona_id
 * @property {string} cargo
 * @property {string | null} firma_url
 * @property {boolean} activo
 * @property {Persona} [persona]
 */

/**
 * @typedef {Object} TipoTramite
 * @property {number} id
 * @property {number} entidad_id
 * @property {string} nombre
 * @property {string} descripcion
 * @property {string} prefijo_folio
 * @property {number} costo_base
 * @property {boolean} requiere_pago
 * @property {boolean} requiere_autorizacion
 * @property {boolean} activo
 */

/**
 * @typedef {Object} PlantillaDocumento
 * @property {number} id
 * @property {number} tipo_tramite_id
 * @property {number} version
 * @property {string} contenido_html
 * @property {boolean} activa
 * @property {number} creado_por
 * @property {string} created_at
 * @property {UsuarioSistema | null} [usuario_creador]
 */

/**
 * @typedef {Object} MovimientoFinanciero
 * @property {number} id
 * @property {string} folio_recibo
 * @property {number} monto
 * @property {EstatusMovimientoFinanciero} estatus
 * @property {string} fecha_movimiento
 */

/**
 * @typedef {Object} TramiteEvidencia
 * @property {number} id
 * @property {number} tramite_id
 * @property {string} nombre_original
 * @property {string} ruta_archivo
 * @property {string} tipo_mime
 * @property {number} tamano_bytes
 * @property {number} subido_por
 * @property {string} created_at
 * @property {UsuarioSistema | null} [usuario]
 */

/**
 * @typedef {Object} TramiteHistorialEstado
 * @property {number} id
 * @property {number} tramite_id
 * @property {EstatusTramite | null} estatus_anterior
 * @property {EstatusTramite} estatus_nuevo
 * @property {number} usuario_id
 * @property {string | null} motivo
 * @property {string} created_at
 * @property {UsuarioSistema | null} [usuario]
 */

/**
 * @typedef {Object} Tramite
 * @property {number} id
 * @property {number} entidad_id
 * @property {number} periodo_id
 * @property {number} tipo_tramite_id
 * @property {number | null} plantilla_id
 * @property {number} habitante_id
 * @property {number | null} autoridad_firmante_id
 * @property {string} folio
 * @property {EstatusTramite} estatus
 * @property {Record<string, any>} datos_capturados
 * @property {number} monto_aplicado
 * @property {boolean} exento_pago
 * @property {string | null} motivo_exencion
 * @property {number | null} movimiento_caja_id
 * @property {string | null} pdf_ruta
 * @property {number} usuario_registro_id
 * @property {number | null} usuario_resolucion_id
 * @property {string | null} motivo_resolucion
 * @property {string} fecha_solicitud
 * @property {string | null} fecha_resolucion
 * @property {TipoTramite} [tipo_tramite]
 * @property {Habitante} [habitante]
 * @property {AutoridadPeriodo} [autoridad_firmante]
 * @property {MovimientoFinanciero | null} [movimiento_caja]
 * @property {UsuarioSistema | null} [usuario_registro]
 * @property {UsuarioSistema | null} [usuario_resolucion]
 * @property {TramiteEvidencia[]} [evidencias]
 * @property {TramiteHistorialEstado[]} [historial_estados]
 */

export const ESTATUS_TRAMITE = Object.freeze({
  PENDIENTE: "PENDIENTE",
  EN_REVISION: "EN_REVISION",
  AUTORIZADO: "AUTORIZADO",
  COMPLETADO: "COMPLETADO",
  RECHAZADO: "RECHAZADO",
  CANCELADO: "CANCELADO",
});

export const ESTATUS_TRAMITE_LIST = Object.values(ESTATUS_TRAMITE);

export const ESTATUS_TRAMITE_META = Object.freeze({
  PENDIENTE: {
    label: "Pendiente",
    bg: "#FEF3C7",
    color: "#B45309",
    border: "#FDE68A",
    dot: "#D97706",
    requiereMotivo: false,
    transiciones: ["EN_REVISION", "AUTORIZADO", "COMPLETADO", "RECHAZADO", "CANCELADO"],
  },
  EN_REVISION: {
    label: "En revisión",
    bg: "#E0F2FE",
    color: "#0369A1",
    border: "#BAE6FD",
    dot: "#0284C7",
    requiereMotivo: false,
    transiciones: ["AUTORIZADO", "COMPLETADO", "RECHAZADO", "CANCELADO"],
  },
  AUTORIZADO: {
    label: "Autorizado",
    bg: "#F4F1FC",
    color: "#4E38A4",
    border: "#E5DFF8",
    dot: "#4E38A4",
    requiereMotivo: false,
    transiciones: ["COMPLETADO", "CANCELADO"],
  },
  COMPLETADO: {
    label: "Completado",
    bg: "#ECFDF5",
    color: "#047857",
    border: "#A7F3D0",
    dot: "#059669",
    requiereMotivo: false,
    transiciones: [],
  },
  RECHAZADO: {
    label: "Rechazado",
    bg: "#FEF2F2",
    color: "#B91C1C",
    border: "#FECACA",
    dot: "#DC2626",
    requiereMotivo: true,
    transiciones: [],
  },
  CANCELADO: {
    label: "Cancelado",
    bg: "#F3F4F6",
    color: "#4B5563",
    border: "#E5E7EB",
    dot: "#6B7280",
    requiereMotivo: true,
    transiciones: [],
  },
});

export const ESTATUS_MOVIMIENTO_FINANCIERO_META = Object.freeze({
  VIGENTE: {
    label: "Recibo vigente",
    shortLabel: "Pagado (Vigente)",
    bg: "#ECFDF5",
    color: "#047857",
    border: "#A7F3D0",
  },
  CORREGIDO: {
    label: "Recibo corregido",
    shortLabel: "Pagado (Corregido)",
    bg: "#E0F2FE",
    color: "#0369A1",
    border: "#BAE6FD",
  },
  PENDIENTE_CANCELACION: {
    label: "Pendiente de cancelación",
    shortLabel: "En cancelación",
    bg: "#FEF3C7",
    color: "#B45309",
    border: "#FDE68A",
  },
  CANCELADO: {
    label: "Recibo cancelado",
    shortLabel: "Cancelado",
    bg: "#FEF2F2",
    color: "#B91C1C",
    border: "#FECACA",
  },
});

export const ESTATUS_HABITANTE_META = Object.freeze({
  ACTIVO: { label: "Activo", bg: "#ECFDF5", color: "#047857" },
  INACTIVO: { label: "Inactivo", bg: "#F3F4F6", color: "#4B5563" },
  BAJA: { label: "Baja", bg: "#FEF2F2", color: "#B91C1C" },
  MIGRANTE: { label: "Migrante", bg: "#E0F2FE", color: "#0369A1" },
  FINADO: { label: "Finado", bg: "#1F2937", color: "#FFFFFF" },
});

export const PLANTILLA_VARIABLES = Object.freeze([
  {
    token: "{{nombre}}",
    label: "Nombre del habitante",
    ejemplo: "María Elena Cruz Bautista",
  },
  {
    token: "{{curp}}",
    label: "CURP",
    ejemplo: "CUBM910415MOCRRA08",
  },
  {
    token: "{{folio}}",
    label: "Folio del trámite",
    ejemplo: "CORI-2026-0008",
  },
  {
    token: "{{fecha}}",
    label: "Fecha de expedición",
    ejemplo: "09 de diciembre de 2026",
  },
  {
    token: "{{entidad}}",
    label: "Entidad / Municipio",
    ejemplo: "Heroica Ciudad de Tlaxiaco, Oaxaca",
  },
  {
    token: "{{unidad_territorial}}",
    label: "Barrio / Agencia / Colonia",
    ejemplo: "Barrio San Diego",
  },
  {
    token: "{{autoridad}}",
    label: "Autoridad firmante",
    ejemplo: "C.P. Rogelio Sánchez Ortiz",
  },
  {
    token: "{{cargo_autoridad}}",
    label: "Cargo de autoridad",
    ejemplo: "Secretario Municipal",
  },
  {
    token: "{{uso_constancia}}",
    label: "Motivo / Destino",
    ejemplo: "Trámite de pasaporte ante SRE",
  },
]);

export const MOTIVOS_DESTINO_FRECUENTES = Object.freeze([
  "Trámite de pasaporte ante SRE",
  "Aclaración de acta en Registro Civil",
  "Inscripción o beca escolar",
  "Programas sociales / Bienestar",
  "Trámite ante IMSS / ISSSTE",
  "Trámite bancario",
  "Trámite laboral",
]);

export const CAMPOS_CAPTURADOS_LABELS = Object.freeze({
  lugar_nacimiento: "Lugar o paraje de nacimiento",
  anios_residencia: "Años de residencia / arraigo",
  domicilio_actual: "Domicilio actual verificado",
  testigo_uno: "Primer testigo de identidad",
  testigo_dos: "Segundo testigo de identidad",
  ocupacion: "Ocupación u oficio actual",
  ingreso_mensual_aprox: "Ingreso mensual familiar estimado (MXN)",
  dependientes_economicos: "Dependientes económicos",
  ubicacion_predio: "Ubicación o paraje del solar/predio",
  superficie_m2: "Superficie aproximada (m²)",
  colindancias: "Medidas y colindancias principales",
  uso_constancia: "Motivo o institución destino",
  observaciones: "Observaciones internas de recepción",
});

/**
 * Definición de campos dinámicos sugeridos para `datos_capturados` según el prefijo del trámite.
 */
export const CAMPOS_DINAMICOS_POR_PREFIJO = Object.freeze({
  CORI: [
    {
      name: "lugar_nacimiento",
      label: "Lugar o paraje de nacimiento",
      placeholder: "Ej. Barrio San Miguel, Heroica Ciudad de Tlaxiaco, Oax.",
      type: "text",
      required: true,
    },
    {
      name: "anios_residencia",
      label: "Años de arraigo en el municipio",
      placeholder: "Ej. 25",
      type: "number",
      required: true,
    },
    {
      name: "uso_constancia",
      label: "Motivo o institución destino",
      placeholder: "Selecciona o escribe el motivo (mín. 10 caracteres)",
      type: "motivo_destino",
      required: true,
    },
  ],
  CVEC: [
    {
      name: "domicilio_actual",
      label: "Domicilio actual verificado",
      placeholder: "Ej. Calle Fray Lucero #14, Barrio San Diego",
      type: "text",
      required: true,
    },
    {
      name: "anios_residencia",
      label: "Años de residencia continua",
      placeholder: "Ej. 8",
      type: "number",
      required: true,
    },
    {
      name: "uso_constancia",
      label: "Motivo o institución destino",
      placeholder: "Selecciona o escribe el motivo (mín. 10 caracteres)",
      type: "motivo_destino",
      required: true,
    },
  ],
  CIDE: [
    {
      name: "testigo_uno",
      label: "Nombre completo del primer testigo",
      placeholder: "Busca en padrón o escribe nombre y apellidos completos",
      type: "testigo",
      otherWitnessField: "testigo_dos",
      required: true,
    },
    {
      name: "testigo_dos",
      label: "Nombre completo del segundo testigo",
      placeholder: "Busca en padrón o escribe nombre y apellidos completos",
      type: "testigo",
      otherWitnessField: "testigo_uno",
      required: true,
    },
    {
      name: "uso_constancia",
      label: "Motivo o institución destino",
      placeholder: "Selecciona o escribe el motivo (mín. 10 caracteres)",
      type: "motivo_destino",
      required: true,
    },
  ],
  CBCO: [
    {
      name: "ocupacion",
      label: "Ocupación u oficio actual",
      placeholder: "Ej. Comerciante / Docente / Agricultor",
      type: "text",
      required: true,
    },
    {
      name: "uso_constancia",
      label: "Motivo o institución destino",
      placeholder: "Selecciona o escribe el motivo (mín. 10 caracteres)",
      type: "motivo_destino",
      required: true,
    },
  ],
  CESC: [
    {
      name: "ocupacion",
      label: "Ocupación principal del solicitante",
      placeholder: "Ej. Labores del campo / Hogar / Artesana textil",
      type: "text",
      required: true,
    },
    {
      name: "ingreso_mensual_aprox",
      label: "Ingreso mensual familiar estimado (MXN)",
      placeholder: "Ej. 3200",
      type: "number",
      required: true,
    },
    {
      name: "dependientes_economicos",
      label: "Número de dependientes económicos",
      placeholder: "Ej. 3",
      type: "number",
      required: true,
    },
    {
      name: "uso_constancia",
      label: "Motivo o institución destino",
      placeholder: "Selecciona o escribe el motivo (mín. 10 caracteres)",
      type: "motivo_destino",
      required: true,
    },
  ],
  CPOS: [
    {
      name: "ubicacion_predio",
      label: "Ubicación o paraje del solar/predio",
      placeholder: "Ej. Paraje Llano Yosovee, Agencia San Pedro Llano Grande",
      type: "text",
      required: true,
    },
    {
      name: "superficie_m2",
      label: "Superficie aproximada (m²)",
      placeholder: "Ej. 240",
      type: "number",
      required: true,
    },
    {
      name: "colindancias",
      label: "Medidas y colindancias principales",
      placeholder: "Norte: Camino real; Sur: Propiedad de C. Pedro Gómez...",
      type: "textarea",
      required: true,
    },
    {
      name: "uso_constancia",
      label: "Motivo o institución destino",
      placeholder: "Selecciona o escribe el motivo (mín. 10 caracteres)",
      type: "motivo_destino",
      required: true,
    },
  ],
  DEFAULT: [
    {
      name: "uso_constancia",
      label: "Motivo o institución destino",
      placeholder: "Selecciona o escribe el motivo (mín. 10 caracteres)",
      type: "motivo_destino",
      required: true,
    },
  ],
});

/**
 * Normaliza un texto eliminando acentos/diacríticos y convirtiendo a minúsculas
 * para búsquedas insensibles a tildes (ej. "maria" -> "maría", "sanchez" -> "sánchez").
 * @param {string | number | null | undefined} value
 * @returns {string}
 */
export function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Concatena el nombre completo de una entidad `personas` manteniendo el modelo normalizado.
 * @param {Persona | null | undefined} persona
 * @param {{ apellidosPrimero?: boolean }} [options]
 * @returns {string}
 */
export function formatNombreCompleto(persona, options = {}) {
  if (!persona) return "Sin registro";
  const { nombres = "", apellido_paterno = "", apellido_materno = "" } = persona;
  const parts = options.apellidosPrimero
    ? [apellido_paterno, apellido_materno, nombres]
    : [nombres, apellido_paterno, apellido_materno];
  return parts.filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
}

/**
 * Valida estrictamente el nombre de un testigo de identidad:
 * - Solo letras (incluyendo tildes/ñ) y espacios.
 * - Al menos 2 palabras reales (nombre y apellido).
 * - No puede coincidir con el solicitante ni con el otro testigo.
 * @param {string} rawValue
 * @param {{ nombreSolicitante?: string, nombreOtroTestigo?: string }} [context]
 * @returns {true | string}
 */
export function validateNombreTestigo(rawValue, context = {}) {
  const clean = String(rawValue || "")
    .replace(/\s+/g, " ")
    .trim();

  if (!clean) {
    return "El nombre completo del testigo es obligatorio.";
  }

  if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/.test(clean)) {
    return "Solo se permiten letras y espacios (sin números, paréntesis ni símbolos).";
  }

  const palabras = clean.split(" ").filter(Boolean);
  if (palabras.length < 2 || palabras.some((w) => w.length < 2)) {
    return "Ingresa nombre y apellido completos (mínimo 2 palabras válidas).";
  }

  const normalizedCurrent = normalizeSearchText(clean);
  const normalizedSolicitante = normalizeSearchText(context.nombreSolicitante);
  const normalizedOtro = normalizeSearchText(context.nombreOtroTestigo);

  if (normalizedSolicitante && normalizedCurrent === normalizedSolicitante) {
    return "El testigo no puede ser la misma persona que solicita el trámite.";
  }

  if (normalizedOtro && normalizedCurrent === normalizedOtro) {
    return "El primer y segundo testigo deben ser personas distintas.";
  }

  return true;
}

/**
 * Formatea montos monetarios en pesos mexicanos (MXN).
 * @param {number | string | null | undefined} monto
 * @returns {string}
 */
export function formatCurrencyMXN(monto) {
  const numeric = Number(monto || 0);
  return new Intl.NumberFormat("es-MX", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: 2,
  }).format(Number.isFinite(numeric) ? numeric : 0);
}

/**
 * Formatea tamaño en bytes a KB / MB legibles.
 * @param {number} bytes
 * @returns {string}
 */
export function formatFileSize(bytes) {
  const size = Number(bytes || 0);
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  return `${(size / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Determina si un trámite requiere pago de derechos municipales y aún no tiene
 * un recibo vigente vinculado ni una exención de pago autorizada.
 * @param {Tramite | null | undefined} tramite
 * @returns {boolean}
 */
export function tienePagoPendiente(tramite) {
  if (!tramite) return false;
  const requierePago = Boolean(tramite.tipo_tramite?.requiere_pago);
  return requierePago && !tramite.exento_pago && !tramite.movimiento_caja_id;
}

/**
 * Construye un folio institucional con formato PREFIJO-AÑO-0001.
 * @param {string} prefijo
 * @param {number} consecutivo
 * @param {number} [anio]
 * @returns {string}
 */
export function buildPreviewFolio(
  prefijo = "TRM",
  consecutivo = 1,
  anio = new Date().getFullYear()
) {
  const cleanPrefix = String(prefijo || "TRM").toUpperCase().trim();
  const padded = String(Math.max(1, consecutivo)).padStart(4, "0");
  return `${cleanPrefix}-${anio}-${padded}`;
}
