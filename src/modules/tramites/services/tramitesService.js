import dayjs from "dayjs";
import "dayjs/locale/es";
import apiClient, { USE_MOCKS, simulateNetworkDelay } from "./apiClient";
import { getMockDb, saveMockDb, hydrateTramite } from "../mocks/tramites.mock";
import {
  ESTATUS_MOVIMIENTO_FINANCIERO_META,
  ESTATUS_TRAMITE,
  ESTATUS_TRAMITE_META,
  buildPreviewFolio,
  formatCurrencyMXN,
  formatFileSize,
  formatNombreCompleto,
  normalizeSearchText,
} from "../types/tramites.types";

dayjs.locale("es");

/**
 * Calcula métricas KPI (RF20) a partir de una colección de trámites.
 * @param {import('../types/tramites.types').Tramite[]} list
 */
export function calcularKpisTramites(list = []) {
  return {
    total: list.length,
    pendientes: list.filter((t) => t.estatus === ESTATUS_TRAMITE.PENDIENTE).length,
    en_revision_autorizados: list.filter(
      (t) =>
        t.estatus === ESTATUS_TRAMITE.EN_REVISION ||
        t.estatus === ESTATUS_TRAMITE.AUTORIZADO
    ).length,
    completados: list.filter((t) => t.estatus === ESTATUS_TRAMITE.COMPLETADO).length,
    rechazados_cancelados: list.filter(
      (t) =>
        t.estatus === ESTATUS_TRAMITE.RECHAZADO ||
        t.estatus === ESTATUS_TRAMITE.CANCELADO
    ).length,
  };
}

/**
 * Obtiene el listado filtrado de trámites y sus KPIs (`GET /api/v1/tramites`).
 * El filtro de texto es insensible a acentos/diacríticos (ej. "maria" encuentra "María").
 * @param {{
 *   search?: string,
 *   estatus?: string,
 *   tipo_tramite_id?: string | number,
 *   fecha_desde?: string,
 *   fecha_hasta?: string,
 *   habitante_id?: number
 * }} [filters]
 */
export async function getTramites(filters = {}) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get("/tramites", { params: filters });
    const items = Array.isArray(data) ? data : data.data || [];
    return {
      data: items,
      kpis: data.kpis || calcularKpisTramites(items),
    };
  }

  await simulateNetworkDelay(140);
  const db = getMockDb();
  const todosHidratados = db.tramites
    .map((t) => hydrateTramite(db, t))
    .sort((a, b) => new Date(b.fecha_solicitud) - new Date(a.fecha_solicitud));

  const kpisGlobales = calcularKpisTramites(todosHidratados);

  let filtrados = [...todosHidratados];

  if (filters.habitante_id) {
    filtrados = filtrados.filter(
      (t) => Number(t.habitante_id) === Number(filters.habitante_id)
    );
  }

  if (filters.estatus && filters.estatus !== "TODOS") {
    filtrados = filtrados.filter((t) => t.estatus === filters.estatus);
  }

  if (filters.tipo_tramite_id && filters.tipo_tramite_id !== "TODOS") {
    filtrados = filtrados.filter(
      (t) => Number(t.tipo_tramite_id) === Number(filters.tipo_tramite_id)
    );
  }

  if (filters.fecha_desde) {
    const start = dayjs(filters.fecha_desde).startOf("day");
    filtrados = filtrados.filter(
      (t) =>
        dayjs(t.fecha_solicitud).isAfter(start) ||
        dayjs(t.fecha_solicitud).isSame(start)
    );
  }

  if (filters.fecha_hasta) {
    const end = dayjs(filters.fecha_hasta).endOf("day");
    filtrados = filtrados.filter(
      (t) =>
        dayjs(t.fecha_solicitud).isBefore(end) ||
        dayjs(t.fecha_solicitud).isSame(end)
    );
  }

  const normalizedTerm = normalizeSearchText(filters.search);
  if (normalizedTerm) {
    filtrados = filtrados.filter((t) => {
      const folio = normalizeSearchText(t.folio);
      const nombre = normalizeSearchText(formatNombreCompleto(t.habitante?.persona));
      const curp = normalizeSearchText(t.habitante?.persona?.curp);
      const padron = normalizeSearchText(t.habitante?.numero_padron);
      const tipoNombre = normalizeSearchText(t.tipo_tramite?.nombre);
      const unidad = normalizeSearchText(t.habitante?.unidad_territorial?.nombre);
      return (
        folio.includes(normalizedTerm) ||
        nombre.includes(normalizedTerm) ||
        curp.includes(normalizedTerm) ||
        padron.includes(normalizedTerm) ||
        tipoNombre.includes(normalizedTerm) ||
        unidad.includes(normalizedTerm)
      );
    });
  }

  return {
    data: filtrados,
    kpis: kpisGlobales,
  };
}

/**
 * Obtiene el detalle completo de un trámite (`GET /api/v1/tramites/:id`).
 * @param {number | string} id
 */
export async function getTramiteById(id) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get(`/tramites/${id}`);
    return data.data || data;
  }

  await simulateNetworkDelay(130);
  const db = getMockDb();
  const found = db.tramites.find((t) => Number(t.id) === Number(id));
  if (!found) {
    throw new Error(`No se encontró el expediente de trámite #${id}.`);
  }
  return hydrateTramite(db, found);
}

/**
 * Obtiene el historial completo de trámites de un habitante específico (RF24).
 * (`GET /api/v1/habitantes/:habitanteId/tramites` o `GET /api/v1/tramites?habitante_id=...`)
 * @param {number | string} habitanteId
 * @returns {Promise<import('../types/tramites.types').Tramite[]>}
 */
export async function getHistorialTramitesHabitante(habitanteId) {
  const res = await getTramites({ habitante_id: Number(habitanteId) });
  return res.data;
}

/**
 * Calcula la previsualización del siguiente folio automático para un tipo de trámite (RF17).
 * (`GET /api/v1/tramites/siguiente-folio?tipo_tramite_id=...`)
 * @param {number | string} tipoTramiteId
 * @returns {Promise<{ folio_sugerido: string, consecutivo: number }>}
 */
export async function getSiguienteFolioPreview(tipoTramiteId) {
  if (!tipoTramiteId) {
    return { folio_sugerido: "—", consecutivo: 1 };
  }

  if (!USE_MOCKS) {
    const { data } = await apiClient.get("/tramites/siguiente-folio", {
      params: { tipo_tramite_id: tipoTramiteId },
    });
    return data;
  }

  await simulateNetworkDelay(70);
  const db = getMockDb();
  const tipo = db.tipos_tramite.find((t) => Number(t.id) === Number(tipoTramiteId));
  if (!tipo) return { folio_sugerido: "—", consecutivo: 1 };

  const anio = dayjs().year();
  const existentesDelTipo = db.tramites.filter(
    (t) =>
      Number(t.tipo_tramite_id) === Number(tipo.id) ||
      String(t.folio || "").startsWith(`${tipo.prefijo_folio}-${anio}-`)
  );
  const consecutivo = existentesDelTipo.length + 1;

  return {
    folio_sugerido: buildPreviewFolio(tipo.prefijo_folio, consecutivo, anio),
    consecutivo,
  };
}

/**
 * Convierte un archivo pequeño a Data URL opcional para previsualización local en modo mock.
 * @param {File} file
 * @returns {Promise<string | null>}
 */
function readFilePreviewUrlSafe(file) {
  return new Promise((resolve) => {
    if (!file || file.size > 1.5 * 1024 * 1024) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

/**
 * Registra una nueva solicitud de trámite con evidencias y control de pago/exención (RF14, RF17, RF22, RF25).
 * Respeta el contrato financiero: si no se vincula un recibo `VIGENTE` existente, `movimiento_caja_id` queda `null`.
 * (`POST /api/v1/tramites`)
 * @param {Object} payload
 * @param {File[]} [archivosEvidencia]
 */
export async function createTramite(payload, archivosEvidencia = []) {
  if (!USE_MOCKS) {
    const formData = new FormData();
    Object.entries(payload).forEach(([key, val]) => {
      if (val === undefined || val === null) return;
      if (key === "datos_capturados") {
        formData.append(key, JSON.stringify(val));
      } else {
        formData.append(key, String(val));
      }
    });
    archivosEvidencia.forEach((file) => {
      formData.append("evidencias[]", file);
    });

    const { data } = await apiClient.post("/tramites", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.data || data;
  }

  await simulateNetworkDelay(240);
  const db = getMockDb();
  const tipo = db.tipos_tramite.find(
    (t) => Number(t.id) === Number(payload.tipo_tramite_id)
  );
  if (!tipo) throw new Error("El tipo de trámite seleccionado no es válido.");

  const habitante = db.habitantes.find(
    (h) => Number(h.id) === Number(payload.habitante_id)
  );
  if (!habitante) throw new Error("Debe seleccionar un habitante válido del padrón.");

  if (payload.exento_pago && !String(payload.motivo_exencion || "").trim()) {
    throw new Error("El motivo de exención de pago es obligatorio.");
  }

  const plantillaActiva =
    db.plantillas_documento.find(
      (p) => Number(p.tipo_tramite_id) === Number(tipo.id) && p.activa
    ) || null;

  const anio = dayjs().year();
  const delMismoPrefijo = db.tramites.filter((t) =>
    String(t.folio || "").startsWith(`${tipo.prefijo_folio}-${anio}-`)
  );
  const folio = buildPreviewFolio(tipo.prefijo_folio, delMismoPrefijo.length + 1, anio);

  const nowIso = dayjs().format("YYYY-MM-DDTHH:mm:ss");
  const nextTramiteId =
    db.tramites.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1;

  const exento = Boolean(payload.exento_pago);
  const montoAplicado =
    !tipo.requiere_pago || exento
      ? 0
      : Number(payload.monto_aplicado ?? tipo.costo_base ?? 0);

  // Solo vincula recibo si existe en `movimientos_financieros` (nunca crea recibo PENDIENTE)
  const movimientoCajaId =
    tipo.requiere_pago && !exento && payload.movimiento_caja_id
      ? Number(payload.movimiento_caja_id)
      : null;

  const nuevoTramite = {
    id: nextTramiteId,
    entidad_id: db.entidad.id,
    periodo_id: db.entidad.periodo_activo_id, // 1 (ID autoincremental)
    tipo_tramite_id: Number(tipo.id),
    plantilla_id: plantillaActiva ? Number(plantillaActiva.id) : null,
    habitante_id: Number(habitante.id),
    autoridad_firmante_id: payload.autoridad_firmante_id
      ? Number(payload.autoridad_firmante_id)
      : 1,
    folio,
    estatus: ESTATUS_TRAMITE.PENDIENTE,
    datos_capturados: payload.datos_capturados || {},
    monto_aplicado: montoAplicado,
    exento_pago: exento,
    motivo_exencion: exento ? String(payload.motivo_exencion).trim() : null,
    movimiento_caja_id: movimientoCajaId,
    pdf_ruta: null,
    usuario_registro_id: db.usuario_sesion.id,
    usuario_resolucion_id: null,
    motivo_resolucion: null,
    fecha_solicitud: nowIso,
    fecha_resolucion: null,
  };

  db.tramites.push(nuevoTramite);

  // Registro de evidencias adjuntas (RF22)
  let nextEvId =
    db.tramite_evidencias.reduce((max, ev) => Math.max(max, Number(ev.id)), 0) + 1;

  const previews = await Promise.all(archivosEvidencia.map(readFilePreviewUrlSafe));
  archivosEvidencia.forEach((file, idx) => {
    db.tramite_evidencias.push({
      id: nextEvId++,
      tramite_id: nextTramiteId,
      nombre_original: file.name,
      ruta_archivo:
        previews[idx] ||
        `/storage/evidencias/${nextTramiteId}/${encodeURIComponent(file.name)}`,
      tipo_mime: file.type || "application/octet-stream",
      tamano_bytes: file.size || 0,
      subido_por: db.usuario_sesion.id,
      created_at: nowIso,
    });
  });

  // Registro de auditoría inicial en `tramite_historial_estados` (RF19)
  const nextHistId =
    db.tramite_historial_estados.reduce((max, h) => Math.max(max, Number(h.id)), 0) + 1;
  db.tramite_historial_estados.push({
    id: nextHistId,
    tramite_id: nextTramiteId,
    estatus_anterior: null,
    estatus_nuevo: ESTATUS_TRAMITE.PENDIENTE,
    usuario_id: db.usuario_sesion.id,
    motivo: exento
      ? `Solicitud registrada con exención de pago: ${nuevoTramite.motivo_exencion}`
      : movimientoCajaId
        ? "Solicitud registrada con recibo de Control de Caja vinculado."
        : "Solicitud registrada en ventanilla (pendiente cobro en Control de Caja).",
    created_at: nowIso,
  });

  saveMockDb(db);
  return hydrateTramite(db, nuevoTramite);
}

/**
 * Sube nuevas evidencias a un trámite existente desde la vista de detalle (RF22).
 * (`POST /api/v1/tramites/:id/evidencias`)
 * @param {number | string} tramiteId
 * @param {File[]} archivos
 */
export async function uploadTramiteEvidencias(tramiteId, archivos = []) {
  if (!archivos.length) {
    throw new Error("Selecciona al menos un archivo para adjuntar al expediente.");
  }

  if (!USE_MOCKS) {
    const formData = new FormData();
    archivos.forEach((file) => formData.append("evidencias[]", file));
    const { data } = await apiClient.post(
      `/tramites/${tramiteId}/evidencias`,
      formData,
      { headers: { "Content-Type": "multipart/form-data" } }
    );
    return data.data || data;
  }

  await simulateNetworkDelay(220);
  const db = getMockDb();
  const tramite = db.tramites.find((t) => Number(t.id) === Number(tramiteId));
  if (!tramite) throw new Error("Trámite no encontrado.");

  const nowIso = dayjs().format("YYYY-MM-DDTHH:mm:ss");
  let nextEvId =
    db.tramite_evidencias.reduce((max, ev) => Math.max(max, Number(ev.id)), 0) + 1;

  const previews = await Promise.all(archivos.map(readFilePreviewUrlSafe));
  archivos.forEach((file, idx) => {
    db.tramite_evidencias.push({
      id: nextEvId++,
      tramite_id: tramite.id,
      nombre_original: file.name,
      ruta_archivo:
        previews[idx] ||
        `/storage/evidencias/${tramite.id}/${encodeURIComponent(file.name)}`,
      tipo_mime: file.type || "application/octet-stream",
      tamano_bytes: file.size || 0,
      subido_por: db.usuario_sesion.id,
      created_at: nowIso,
    });
  });

  saveMockDb(db);
  return hydrateTramite(db, tramite);
}

/**
 * Abre o descarga una evidencia adjunta del expediente.
 * @param {import('../types/tramites.types').TramiteEvidencia} evidencia
 */
export function openEvidenciaPreview(evidencia) {
  if (!evidencia) return;

  if (!USE_MOCKS || String(evidencia.ruta_archivo || "").startsWith("data:")) {
    const win = window.open("", "_blank", "noopener,noreferrer,width=880,height=780");
    if (!win) return;
    const isImg = String(evidencia.tipo_mime || "").startsWith("image/");
    win.document.write(`<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"/><title>${evidencia.nombre_original}</title></head>
<body style="margin:0;background:#111827;display:flex;align-items:center;justify-content:center;min-height:100vh;">
  ${
    isImg
      ? `<img src="${evidencia.ruta_archivo}" alt="${evidencia.nombre_original}" style="max-width:95%;max-height:95vh;border-radius:8px;" />`
      : `<iframe src="${evidencia.ruta_archivo}" title="${evidencia.nombre_original}" style="width:100%;height:100vh;border:none;background:#fff;"></iframe>`
  }
</body></html>`);
    win.document.close();
    return;
  }

  // En modo mock para archivos semilla, muestra ficha comprobatoria del documento almacenado
  const win = window.open("", "_blank", "noopener,noreferrer,width=720,height=600");
  if (!win) return;
  win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Evidencia - ${evidencia.nombre_original}</title>
  <style>
    body { font-family: "Segoe UI", sans-serif; background: #F5F6FA; padding: 32px; color: #111827; }
    .card { max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #E5E7EB; border-radius: 14px; padding: 32px; }
    .tag { display: inline-block; background: #F4F1FC; color: #4E38A4; font-weight: 700; font-size: 12px; padding: 4px 10px; border-radius: 6px; margin-bottom: 12px; }
    .meta { margin-top: 20px; border-top: 1px solid #E5E7EB; padding-top: 16px; font-size: 13px; color: #4B5563; line-height: 1.8; }
  </style>
</head>
<body>
  <div class="card">
    <span class="tag">FICHA DE DOCUMENTO ADJUNTO</span>
    <h2 style="margin:0 0 8px;">${evidencia.nombre_original}</h2>
    <p style="margin:0;color:#6B7280;font-size:14px;">Documento digitalizado e integrado al expediente administrativo de la Secretaría Municipal.</p>
    <div class="meta">
      <div><strong>Formato:</strong> ${evidencia.tipo_mime}</div>
      <div><strong>Tamaño:</strong> ${formatFileSize(evidencia.tamano_bytes)}</div>
      <div><strong>Registrado por:</strong> ${
        evidencia.usuario
          ? formatNombreCompleto(evidencia.usuario.persona)
          : `Operador #${evidencia.subido_por}`
      }</div>
      <div><strong>Fecha de recepción:</strong> ${dayjs(evidencia.created_at).format("DD/MM/YYYY HH:mm")}</div>
    </div>
  </div>
</body>
</html>`);
  win.document.close();
}

/**
 * Cambia el estatus de un trámite registrando bitácora en `tramite_historial_estados` (RF19, RF23).
 * (`PATCH /api/v1/tramites/:id/estatus`)
 * @param {number | string} id
 * @param {{ estatus_nuevo: import('../types/tramites.types').EstatusTramite, motivo?: string }} payload
 */
export async function cambiarEstatusTramite(id, payload) {
  const metaNuevo = ESTATUS_TRAMITE_META[payload.estatus_nuevo];
  if (!metaNuevo) {
    throw new Error("El estatus solicitado no es válido.");
  }
  if (metaNuevo.requiereMotivo && !String(payload.motivo || "").trim()) {
    throw new Error(
      `Debe capturar un motivo obligatorio para marcar el trámite como ${metaNuevo.label.toLowerCase()}.`
    );
  }

  if (!USE_MOCKS) {
    const { data } = await apiClient.patch(`/tramites/${id}/estatus`, payload);
    return data.data || data;
  }

  await simulateNetworkDelay(180);
  const db = getMockDb();
  const idx = db.tramites.findIndex((t) => Number(t.id) === Number(id));
  if (idx === -1) throw new Error("Trámite no encontrado.");

  const actual = db.tramites[idx];
  const tipo = db.tipos_tramite.find(
    (t) => Number(t.id) === Number(actual.tipo_tramite_id)
  );

  // Candado financiero: prohibir pasar a COMPLETADO si requiere pago y sigue pendiente en Caja
  if (
    payload.estatus_nuevo === ESTATUS_TRAMITE.COMPLETADO &&
    tipo?.requiere_pago &&
    !actual.exento_pago &&
    !actual.movimiento_caja_id
  ) {
    throw new Error(
      "No es posible marcar el trámite como completado mientras el pago esté pendiente. Vincula primero un recibo vigente de Caja o aplica una exención autorizada."
    );
  }

  const nowIso = dayjs().format("YYYY-MM-DDTHH:mm:ss");
  const motivoLimpio = String(payload.motivo || "").trim() || null;

  const esResolucionFinal = [
    ESTATUS_TRAMITE.AUTORIZADO,
    ESTATUS_TRAMITE.COMPLETADO,
    ESTATUS_TRAMITE.RECHAZADO,
    ESTATUS_TRAMITE.CANCELADO,
  ].includes(payload.estatus_nuevo);

  // Al marcar COMPLETADO, congela la plantilla activa actual para garantizar inmutabilidad histórica
  const plantillaActivaAlCompletar =
    payload.estatus_nuevo === ESTATUS_TRAMITE.COMPLETADO
      ? db.plantillas_documento.find(
          (p) =>
            Number(p.tipo_tramite_id) === Number(actual.tipo_tramite_id) &&
            Boolean(p.activa)
        )
      : null;

  const actualizado = {
    ...actual,
    estatus: payload.estatus_nuevo,
    plantilla_id: plantillaActivaAlCompletar
      ? Number(plantillaActivaAlCompletar.id)
      : actual.plantilla_id,
    usuario_resolucion_id: esResolucionFinal
      ? db.usuario_sesion.id
      : actual.usuario_resolucion_id,
    motivo_resolucion: motivoLimpio || actual.motivo_resolucion,
    fecha_resolucion: esResolucionFinal ? nowIso : actual.fecha_resolucion,
    pdf_ruta:
      payload.estatus_nuevo === ESTATUS_TRAMITE.COMPLETADO
        ? `/storage/constancias/${dayjs().year()}/${actual.folio}.pdf`
        : actual.pdf_ruta,
  };

  db.tramites[idx] = actualizado;

  const nextHistId =
    db.tramite_historial_estados.reduce((max, h) => Math.max(max, Number(h.id)), 0) + 1;
  db.tramite_historial_estados.push({
    id: nextHistId,
    tramite_id: actual.id,
    estatus_anterior: actual.estatus,
    estatus_nuevo: payload.estatus_nuevo,
    usuario_id: db.usuario_sesion.id,
    motivo:
      motivoLimpio ||
      `Cambio de estatus a ${ESTATUS_TRAMITE_META[payload.estatus_nuevo].label}.`,
    created_at: nowIso,
  });

  saveMockDb(db);
  return hydrateTramite(db, actualizado);
}

/**
 * Vincula posteriormente un recibo vigente de Control de Caja o autoriza exención de pago
 * para un trámite registrado inicialmente como pendiente de cobro.
 * (`PATCH /api/v1/tramites/:id/pago`)
 * @param {number | string} id
 * @param {{
 *   exento_pago: boolean,
 *   motivo_exencion?: string | null,
 *   movimiento_caja_id?: number | string | null
 * }} payload
 */
export async function actualizarPagoTramite(id, payload) {
  const exento = Boolean(payload.exento_pago);
  const motivoLimpio = String(payload.motivo_exencion || "").trim();

  if (exento && motivoLimpio.length < 10) {
    throw new Error(
      "Para autorizar una exención de pago debes registrar un motivo de al menos 10 caracteres."
    );
  }

  if (!exento && !payload.movimiento_caja_id) {
    throw new Error("Selecciona un recibo vigente de Control de Caja para vincular.");
  }

  if (!USE_MOCKS) {
    const { data } = await apiClient.patch(`/tramites/${id}/pago`, {
      exento_pago: exento,
      motivo_exencion: exento ? motivoLimpio : null,
      movimiento_caja_id: exento ? null : Number(payload.movimiento_caja_id),
    });
    return data.data || data;
  }

  await simulateNetworkDelay(180);
  const db = getMockDb();
  const idx = db.tramites.findIndex((t) => Number(t.id) === Number(id));
  if (idx === -1) throw new Error("Trámite no encontrado.");

  const actual = db.tramites[idx];
  const tipo = db.tipos_tramite.find(
    (t) => Number(t.id) === Number(actual.tipo_tramite_id)
  );

  let recibo = null;
  if (!exento) {
    recibo = db.movimientos_financieros.find(
      (m) => Number(m.id) === Number(payload.movimiento_caja_id)
    );
    if (!recibo || (recibo.estatus !== "VIGENTE" && recibo.estatus !== "CORREGIDO")) {
      throw new Error("El recibo seleccionado no se encuentra vigente en Caja.");
    }
  }

  const nowIso = dayjs().format("YYYY-MM-DDTHH:mm:ss");
  const actualizado = {
    ...actual,
    exento_pago: exento,
    motivo_exencion: exento ? motivoLimpio : null,
    movimiento_caja_id: exento ? null : recibo.id,
    monto_aplicado: exento
      ? 0
      : Number(tipo?.costo_base ?? actual.monto_aplicado ?? recibo.monto ?? 0),
  };

  db.tramites[idx] = actualizado;

  const nextHistId =
    db.tramite_historial_estados.reduce((max, h) => Math.max(max, Number(h.id)), 0) + 1;
  db.tramite_historial_estados.push({
    id: nextHistId,
    tramite_id: actual.id,
    estatus_anterior: actual.estatus,
    estatus_nuevo: actual.estatus,
    usuario_id: db.usuario_sesion.id,
    motivo: exento
      ? `Se autorizó exención de pago municipal: ${motivoLimpio}`
      : `Se vinculó recibo oficial de Tesorería ${recibo.folio_recibo} por ${formatCurrencyMXN(
          recibo.monto
        )}.`,
    created_at: nowIso,
  });

  saveMockDb(db);
  return hydrateTramite(db, actualizado);
}

/**
 * Interpola las 9 variables institucionales dentro del HTML de una plantilla.
 * @param {string} rawHtml
 * @param {Record<string, string>} vars
 * @returns {string}
 */
export function interpolatePlantillaHtml(rawHtml = "", vars = {}) {
  return String(rawHtml || "")
    .replaceAll("{{nombre}}", vars.nombre || "")
    .replaceAll("{{curp}}", vars.curp || "")
    .replaceAll("{{folio}}", vars.folio || "")
    .replaceAll("{{fecha}}", vars.fecha || "")
    .replaceAll("{{entidad}}", vars.entidad || "")
    .replaceAll("{{unidad_territorial}}", vars.unidad_territorial || "")
    .replaceAll("{{autoridad}}", vars.autoridad || "")
    .replaceAll("{{cargo_autoridad}}", vars.cargo_autoridad || "")
    .replaceAll("{{uso_constancia}}", vars.uso_constancia || "");
}

/**
 * Renderiza el HTML interpolado de la constancia oficial de un trámite (RF15, RF16).
 * @param {import('../types/tramites.types').Tramite} tramite
 * @returns {Promise<string>}
 */
export async function buildConstanciaHtmlForTramite(tramite) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get(`/tramites/${tramite.id}/constancia-preview`);
    return data.html || "";
  }

  const db = getMockDb();
  const plantillaActivaDelTipo = db.plantillas_documento.find(
    (p) =>
      Number(p.tipo_tramite_id) === Number(tramite.tipo_tramite_id) &&
      Boolean(p.activa)
  );
  const plantillaHistorica = tramite.plantilla_id
    ? db.plantillas_documento.find(
        (p) => Number(p.id) === Number(tramite.plantilla_id)
      )
    : null;

  // Regla de negocio:
  // - Trámites COMPLETADOS conservan su `plantilla_id` histórica (inmutabilidad).
  // - Trámites PENDIENTE, EN_REVISION, AUTORIZADO (y no completados) usan siempre la versión `activa: true` actual.
  const plantilla =
    tramite.estatus === ESTATUS_TRAMITE.COMPLETADO
      ? plantillaHistorica || plantillaActivaDelTipo
      : plantillaActivaDelTipo || plantillaHistorica;

  const baseHtml =
    plantilla?.contenido_html ??
    `<p>Constancia oficial correspondiente al folio <strong>{{folio}}</strong> a favor de <strong>{{nombre}}</strong> ({{curp}}).</p>`;

  const nombreHabitante = formatNombreCompleto(tramite.habitante?.persona);
  const curp = tramite.habitante?.persona?.curp || "SIN CURP";
  const unidadTerritorial =
    tramite.habitante?.unidad_territorial?.nombre || "Cabecera Municipal";
  const nombreAutoridad = tramite.autoridad_firmante
    ? formatNombreCompleto(tramite.autoridad_firmante.persona)
    : "C. Secretario Municipal";
  const cargoAutoridad = tramite.autoridad_firmante?.cargo || "Secretario Municipal";
  const usoConstancia =
    tramite.datos_capturados?.uso_constancia || "los fines legales que al interesado convengan";
  const fechaFormateada = dayjs(
    tramite.fecha_resolucion || tramite.fecha_solicitud
  ).format("DD [de] MMMM [de] YYYY");

  return interpolatePlantillaHtml(baseHtml, {
    nombre: nombreHabitante,
    curp,
    folio: tramite.folio,
    fecha: fechaFormateada,
    entidad: db.entidad.nombre,
    unidad_territorial: unidadTerritorial,
    autoridad: nombreAutoridad,
    cargo_autoridad: cargoAutoridad,
    uso_constancia: usoConstancia,
  });
}

/**
 * Descarga el PDF binario oficial generado por Laravel (`GET /api/v1/tramites/:id/pdf` con `responseType: 'blob'`).
 * Mientras `USE_MOCKS = true`, utiliza como fallback la hoja carta imprimible del navegador.
 * @param {import('../types/tramites.types').Tramite} tramite
 */
export async function descargarTramitePdfOficial(tramite) {
  if (!USE_MOCKS) {
    const response = await apiClient.get(`/tramites/${tramite.id}/pdf`, {
      responseType: "blob",
    });
    const blob = new Blob([response.data], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${tramite.folio || `tramite_${tramite.id}`}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    return;
  }

  await openPrintConstanciaWindow(tramite);
}

/**
 * Abre una ventana de impresión limpia en formato hoja carta con la constancia oficial (RF15, RF16).
 * @param {import('../types/tramites.types').Tramite} tramite
 */
export async function openPrintConstanciaWindow(tramite) {
  const bodyHtml = await buildConstanciaHtmlForTramite(tramite);
  const autoridadNombre = tramite.autoridad_firmante
    ? formatNombreCompleto(tramite.autoridad_firmante.persona)
    : "C. Secretario Municipal";
  const autoridadCargo = tramite.autoridad_firmante?.cargo || "Autoridad Municipal";

  const win = window.open("", "_blank", "noopener,noreferrer,width=900,height=950");
  if (!win) {
    throw new Error(
      "El navegador bloqueó la ventana emergente. Permite ventanas emergentes para imprimir o guardar como PDF."
    );
  }

  win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>${tramite.folio} - ${tramite.tipo_tramite?.nombre || "Constancia Municipal"}</title>
  <style>
    @page { size: letter; margin: 20mm 22mm; }
    body {
      font-family: "Georgia", "Times New Roman", serif;
      color: #111827;
      margin: 0;
      padding: 24px;
      background: #F3F4F6;
    }
    .sheet {
      max-width: 740px;
      margin: 0 auto;
      background: #FFFFFF;
      padding: 48px 56px;
      border: 1px solid #E5E7EB;
      box-shadow: 0 10px 30px rgba(0,0,0,0.08);
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 3px double #4E38A4;
      padding-bottom: 16px;
      margin-bottom: 28px;
      gap: 16px;
    }
    .header-title h1 {
      margin: 0;
      font-size: 16px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #111827;
    }
    .header-title p {
      margin: 4px 0 0;
      font-size: 12px;
      color: #4B5563;
    }
    .seal {
      font-family: "Segoe UI", sans-serif;
      font-size: 11px;
      font-weight: 700;
      color: #4E38A4;
      border: 1px solid #4E38A4;
      padding: 6px 10px;
      border-radius: 6px;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .content {
      font-size: 14.5px;
      line-height: 1.8;
    }
    .signature {
      margin-top: 68px;
      text-align: center;
    }
    .signature-line {
      width: 280px;
      border-top: 1px solid #111827;
      margin: 0 auto 8px;
    }
    .footer-meta {
      margin-top: 44px;
      padding-top: 12px;
      border-top: 1px solid #E5E7EB;
      font-family: "Segoe UI", sans-serif;
      font-size: 11px;
      color: #6B7280;
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
    }
    .toolbar {
      max-width: 740px;
      margin: 0 auto 16px;
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      font-family: "Segoe UI", sans-serif;
    }
    .btn {
      background: #4E38A4;
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 10px 18px;
      font-weight: 600;
      cursor: pointer;
    }
    @media print {
      body { background: #FFFFFF; padding: 0; }
      .sheet { box-shadow: none; border: none; padding: 0; }
      .toolbar { display: none; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <button class="btn" onclick="window.print()">Imprimir / Guardar como PDF</button>
  </div>
  <div class="sheet">
    <div class="header">
      <div class="header-title">
        <h1>H. Ayuntamiento Constitucional de Heroica Ciudad de Tlaxiaco</h1>
        <p>Distrito XVI Tlaxiaco, Región Mixteca, Estado de Oaxaca · Administración 2025–2027</p>
      </div>
      <div class="seal">Secretaría Municipal</div>
    </div>
    <div class="content">${bodyHtml}</div>
    <div class="signature">
      <p style="margin-bottom:54px; font-weight:bold; letter-spacing:2px;">ATENTAMENTE<br/><span style="font-size:12px; font-weight:normal;">"EL RESPETO AL DERECHO AJENO ES LA PAZ"</span></p>
      <div class="signature-line"></div>
      <strong>${autoridadNombre}</strong><br/>
      <span style="font-size:13px; color:#374151;">${autoridadCargo}</span>
    </div>
    <div class="footer-meta">
      <span>Folio Oficial: ${tramite.folio}</span>
      <span>Padrón: ${tramite.habitante?.numero_padron || "N/A"}</span>
      <span>Estatus: ${ESTATUS_TRAMITE_META[tramite.estatus]?.label || tramite.estatus}</span>
    </div>
  </div>
</body>
</html>`);
  win.document.close();
}

/**
 * Exporta los trámites filtrados a CSV con BOM UTF-8 compatible con Microsoft Excel (RF26).
 * @param {import('../types/tramites.types').Tramite[]} tramites
 */
export function exportTramitesToExcelCsv(tramites = []) {
  const headers = [
    "Folio",
    "Tipo de Trámite",
    "Nombre del Habitante",
    "CURP",
    "Número Padrón",
    "Estatus",
    "Monto Aplicado (MXN)",
    "Exento Pago",
    "Recibo Caja",
    "Estatus Recibo",
    "Registrado Por",
    "Fecha Solicitud",
    "Fecha Resolución",
  ];

  const escapeCsv = (val) => {
    const str = String(val ?? "").replace(/"/g, '""');
    return `"${str}"`;
  };

  const rows = tramites.map((t) => [
    t.folio,
    t.tipo_tramite?.nombre || "",
    formatNombreCompleto(t.habitante?.persona),
    t.habitante?.persona?.curp || "",
    t.habitante?.numero_padron || "",
    ESTATUS_TRAMITE_META[t.estatus]?.label || t.estatus,
    Number(t.monto_aplicado || 0).toFixed(2),
    t.exento_pago ? "SÍ" : "NO",
    t.movimiento_caja?.folio_recibo ||
      (t.exento_pago
        ? "EXENTO"
        : !t.tipo_tramite?.requiere_pago
          ? "GRATUITO"
          : "PENDIENTE EN CAJA"),
    t.movimiento_caja
      ? ESTATUS_MOVIMIENTO_FINANCIERO_META[t.movimiento_caja.estatus]?.label ||
        t.movimiento_caja.estatus
      : "—",
    t.usuario_registro ? formatNombreCompleto(t.usuario_registro.persona) : "—",
    dayjs(t.fecha_solicitud).format("DD/MM/YYYY HH:mm"),
    t.fecha_resolucion ? dayjs(t.fecha_resolucion).format("DD/MM/YYYY HH:mm") : "—",
  ]);

  const csvContent =
    "\uFEFF" +
    [headers.map(escapeCsv).join(","), ...rows.map((r) => r.map(escapeCsv).join(","))].join(
      "\r\n"
    );

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `reporte_tramites_${dayjs().format("YYYYMMDD_HHmm")}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Abre una vista imprimible (PDF) con el reporte tabular de trámites filtrados (RF26).
 * @param {import('../types/tramites.types').Tramite[]} tramites
 */
export function openPrintReporteTramites(tramites = []) {
  const win = window.open("", "_blank", "noopener,noreferrer,width=1050,height=800");
  if (!win) {
    throw new Error(
      "El navegador bloqueó la ventana emergente. Permite ventanas emergentes para imprimir el reporte."
    );
  }

  const totalRecaudado = tramites.reduce(
    (sum, t) => sum + Number(t.monto_aplicado || 0),
    0
  );

  const rowsHtml = tramites
    .map(
      (t) => `<tr>
        <td><strong>${t.folio}</strong></td>
        <td>${t.tipo_tramite?.nombre || "—"}</td>
        <td>${formatNombreCompleto(t.habitante?.persona)}<br/><small style="color:#6B7280">${t.habitante?.persona?.curp || ""}</small></td>
        <td>${ESTATUS_TRAMITE_META[t.estatus]?.label || t.estatus}</td>
        <td style="text-align:right">${
          t.exento_pago
            ? "Exento ($0.00)"
            : !t.tipo_tramite?.requiere_pago
              ? "Gratuito ($0.00)"
              : `${formatCurrencyMXN(t.monto_aplicado)}<br/><small style="color:#6B7280">${
                  t.movimiento_caja ? `${t.movimiento_caja.folio_recibo} (Vigente)` : "Pendiente en caja"
                }</small>`
        }</td>
        <td>${dayjs(t.fecha_solicitud).format("DD/MM/YYYY HH:mm")}</td>
      </tr>`
    )
    .join("");

  win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <title>Reporte de Trámites y Constancias</title>
  <style>
    body { font-family: "Segoe UI", Arial, sans-serif; color: #111827; padding: 28px; }
    .head { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #4E38A4; padding-bottom: 12px; margin-bottom: 20px; }
    h1 { margin: 0; font-size: 20px; color: #111827; }
    p { margin: 4px 0 0; font-size: 12px; color: #6B7280; }
    table { width: 100%; border-collapse: collapse; font-size: 12px; }
    th { background: #F4F1FC; color: #4E38A4; text-align: left; padding: 10px 8px; border-bottom: 1px solid #E5DFF8; }
    td { padding: 9px 8px; border-bottom: 1px solid #E5E7EB; vertical-align: top; }
    .summary { margin-top: 16px; text-align: right; font-size: 13px; font-weight: 700; }
    .btn { background: #4E38A4; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; margin-bottom: 16px; }
    @media print { .btn { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <button class="btn" onclick="window.print()">Imprimir / Guardar Reporte PDF</button>
  <div class="head">
    <div>
      <h1>Reporte de Trámites y Constancias Municipales</h1>
      <p>H. Ayuntamiento de Heroica Ciudad de Tlaxiaco, Oaxaca</p>
    </div>
    <div style="text-align:right">
      <p><strong>Registros incluidos:</strong> ${tramites.length}</p>
      <p><strong>Generado:</strong> ${dayjs().format("DD/MM/YYYY HH:mm")}</p>
    </div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Folio</th>
        <th>Tipo de Trámite</th>
        <th>Habitante / CURP</th>
        <th>Estatus</th>
        <th style="text-align:right">Monto / Caja</th>
        <th>Fecha Solicitud</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>
  <div class="summary">Monto total aplicado en el corte: ${formatCurrencyMXN(totalRecaudado)}</div>
</body>
</html>`);
  win.document.close();
}
