import dayjs from "dayjs";
import apiClient, { USE_MOCKS, simulateNetworkDelay } from "./apiClient";
import {
  getMockDb,
  saveMockDb,
  hydrateHabitante,
  hydrateAutoridad,
  hydrateUsuario,
} from "../mocks/tramites.mock";
import {
  formatNombreCompleto,
  normalizeSearchText,
} from "../types/tramites.types";

/**
 * Obtiene el catálogo de tipos de trámite (`GET /api/v1/tipos-tramite`).
 * @param {{ solo_activos?: boolean }} [params]
 * @returns {Promise<import('../types/tramites.types').TipoTramite[]>}
 */
export async function getTiposTramite(params = {}) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get("/tipos-tramite", { params });
    return Array.isArray(data) ? data : data.data || [];
  }

  await simulateNetworkDelay(100);
  const db = getMockDb();
  let items = [...db.tipos_tramite];
  if (params.solo_activos) {
    items = items.filter((item) => Boolean(item.activo));
  }
  return items.sort((a, b) => a.id - b.id);
}

/**
 * Crea un nuevo tipo de trámite (`POST /api/v1/tipos-tramite`).
 * @param {Partial<import('../types/tramites.types').TipoTramite>} payload
 */
export async function createTipoTramite(payload) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.post("/tipos-tramite", payload);
    return data.data || data;
  }

  await simulateNetworkDelay(180);
  const db = getMockDb();
  const cleanPrefix = String(payload.prefijo_folio || "TRM")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);

  const prefixDuplicado = db.tipos_tramite.some(
    (item) => item.prefijo_folio.toUpperCase() === cleanPrefix
  );
  if (prefixDuplicado) {
    throw new Error(`El prefijo "${cleanPrefix}" ya está asignado a otro tipo de trámite.`);
  }

  const nextId =
    db.tipos_tramite.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1;

  const nuevo = {
    id: nextId,
    entidad_id: db.entidad.id,
    nombre: String(payload.nombre || "").trim(),
    descripcion: String(payload.descripcion || "").trim(),
    prefijo_folio: cleanPrefix,
    costo_base: payload.requiere_pago ? Number(payload.costo_base || 0) : 0,
    requiere_pago: Boolean(payload.requiere_pago),
    requiere_autorizacion: Boolean(payload.requiere_autorizacion),
    activo: payload.activo !== undefined ? Boolean(payload.activo) : true,
  };

  db.tipos_tramite.push(nuevo);

  // Crea plantilla inicial versión 1 activa para el nuevo tipo de trámite
  const nextPlantillaId =
    db.plantillas_documento.reduce((max, p) => Math.max(max, Number(p.id)), 0) + 1;
  db.plantillas_documento.push({
    id: nextPlantillaId,
    tipo_tramite_id: nuevo.id,
    version: 1,
    activa: true,
    creado_por: db.usuario_sesion.id,
    created_at: dayjs().format("YYYY-MM-DDTHH:mm:ss"),
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}<br/><strong>ASUNTO:</strong> ${nuevo.nombre.toUpperCase()}</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">Quien suscribe, <strong>{{autoridad}}</strong>, en calidad de <strong>{{cargo_autoridad}}</strong> de <strong>{{entidad}}</strong>, hace constar que el(la) C. <strong>{{nombre}}</strong>, con CURP <strong>{{curp}}</strong> y domicilio en <strong>{{unidad_territorial}}</strong>, solicitó y acreditó los requisitos correspondientes a <strong>${nuevo.nombre}</strong>.</p>
<p style="text-align:justify; line-height:1.8;">Se extiende la presente para fines de <em>{{uso_constancia}}</em> en <strong>{{entidad}}</strong>, con fecha <strong>{{fecha}}</strong>.</p>`,
  });

  saveMockDb(db);
  return nuevo;
}

/**
 * Actualiza un tipo de trámite (`PUT /api/v1/tipos-tramite/:id`).
 * @param {number} id
 * @param {Partial<import('../types/tramites.types').TipoTramite>} payload
 */
export async function updateTipoTramite(id, payload) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.put(`/tipos-tramite/${id}`, payload);
    return data.data || data;
  }

  await simulateNetworkDelay(160);
  const db = getMockDb();
  const idx = db.tipos_tramite.findIndex((item) => Number(item.id) === Number(id));
  if (idx === -1) throw new Error("Tipo de trámite no encontrado.");

  const current = db.tipos_tramite[idx];
  const nextPrefix = String(payload.prefijo_folio ?? current.prefijo_folio)
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 6);

  const prefixDuplicado = db.tipos_tramite.some(
    (item) =>
      Number(item.id) !== Number(id) &&
      item.prefijo_folio.toUpperCase() === nextPrefix
  );
  if (prefixDuplicado) {
    throw new Error(`El prefijo "${nextPrefix}" ya pertenece a otro tipo de trámite.`);
  }

  const nextRequierePago = Boolean(payload.requiere_pago ?? current.requiere_pago);

  const updated = {
    ...current,
    ...payload,
    id: current.id,
    entidad_id: current.entidad_id,
    nombre: String(payload.nombre ?? current.nombre).trim(),
    descripcion: String(payload.descripcion ?? current.descripcion).trim(),
    prefijo_folio: nextPrefix,
    requiere_pago: nextRequierePago,
    requiere_autorizacion: Boolean(
      payload.requiere_autorizacion ?? current.requiere_autorizacion
    ),
    activo: Boolean(payload.activo ?? current.activo),
    costo_base: nextRequierePago
      ? Number(payload.costo_base ?? current.costo_base ?? 0)
      : 0,
  };

  db.tipos_tramite[idx] = updated;
  saveMockDb(db);
  return updated;
}

/**
 * Obtiene las versiones de plantilla de un tipo de trámite (`GET /api/v1/tipos-tramite/:id/plantillas`).
 * @param {number} tipoTramiteId
 * @returns {Promise<import('../types/tramites.types').PlantillaDocumento[]>}
 */
export async function getPlantillasByTipo(tipoTramiteId) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get(`/tipos-tramite/${tipoTramiteId}/plantillas`);
    return Array.isArray(data) ? data : data.data || [];
  }

  await simulateNetworkDelay(100);
  const db = getMockDb();
  return db.plantillas_documento
    .filter((p) => Number(p.tipo_tramite_id) === Number(tipoTramiteId))
    .sort((a, b) => Number(b.version) - Number(a.version))
    .map((p) => ({
      ...p,
      usuario_creador: hydrateUsuario(db, p.creado_por),
    }));
}

/**
 * Guarda una nueva versión activa de plantilla sin destruir las anteriores
 * (`POST /api/v1/tipos-tramite/:id/plantillas`).
 * @param {number} tipoTramiteId
 * @param {{ contenido_html: string }} payload
 */
export async function saveNuevaVersionPlantilla(tipoTramiteId, payload) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.post(
      `/tipos-tramite/${tipoTramiteId}/plantillas`,
      payload
    );
    return data.data || data;
  }

  await simulateNetworkDelay(180);
  const db = getMockDb();
  const existentes = db.plantillas_documento.filter(
    (p) => Number(p.tipo_tramite_id) === Number(tipoTramiteId)
  );
  const maxVersion = existentes.reduce(
    (max, item) => Math.max(max, Number(item.version)),
    0
  );

  db.plantillas_documento = db.plantillas_documento.map((p) =>
    Number(p.tipo_tramite_id) === Number(tipoTramiteId)
      ? { ...p, activa: false }
      : p
  );

  const nextId =
    db.plantillas_documento.reduce((max, item) => Math.max(max, Number(item.id)), 0) + 1;

  const nueva = {
    id: nextId,
    tipo_tramite_id: Number(tipoTramiteId),
    version: maxVersion + 1,
    contenido_html: payload.contenido_html,
    activa: true,
    creado_por: db.usuario_sesion.id,
    created_at: dayjs().format("YYYY-MM-DDTHH:mm:ss"),
  };

  db.plantillas_documento.push(nueva);
  saveMockDb(db);
  return {
    ...nueva,
    usuario_creador: hydrateUsuario(db, nueva.creado_por),
  };
}

/**
 * Reactiva una versión histórica de plantilla sin eliminar ninguna versión previa
 * (`PATCH /api/v1/tipos-tramite/:tipoId/plantillas/:plantillaId/activar`).
 * @param {number} tipoTramiteId
 * @param {number} plantillaId
 */
export async function activarVersionPlantilla(tipoTramiteId, plantillaId) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.patch(
      `/tipos-tramite/${tipoTramiteId}/plantillas/${plantillaId}/activar`
    );
    return data.data || data;
  }

  await simulateNetworkDelay(150);
  const db = getMockDb();
  const target = db.plantillas_documento.find(
    (p) =>
      Number(p.id) === Number(plantillaId) &&
      Number(p.tipo_tramite_id) === Number(tipoTramiteId)
  );
  if (!target) {
    throw new Error("La versión de plantilla solicitada no existe.");
  }

  db.plantillas_documento = db.plantillas_documento.map((p) => {
    if (Number(p.tipo_tramite_id) !== Number(tipoTramiteId)) return p;
    return {
      ...p,
      activa: Number(p.id) === Number(plantillaId),
    };
  });

  saveMockDb(db);
  return {
    ...target,
    activa: true,
    usuario_creador: hydrateUsuario(db, target.creado_por),
  };
}

/**
 * Busca habitantes en el padrón normalizado (`GET /api/v1/habitantes`).
 * Búsqueda insensible a acentos/diacríticos.
 * @param {{ search?: string, solo_activos?: boolean }} [params]
 * @returns {Promise<import('../types/tramites.types').Habitante[]>}
 */
export async function searchHabitantes(params = {}) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get("/habitantes", { params });
    return Array.isArray(data) ? data : data.data || [];
  }

  await simulateNetworkDelay(100);
  const db = getMockDb();
  const term = normalizeSearchText(params.search);

  let list = db.habitantes.map((h) => hydrateHabitante(db, h.id)).filter(Boolean);

  if (params.solo_activos) {
    list = list.filter((h) => h.estatus === "ACTIVO" || h.estatus === "MIGRANTE");
  }

  if (term) {
    list = list.filter((h) => {
      const nombreCompleto = normalizeSearchText(formatNombreCompleto(h.persona));
      const curp = normalizeSearchText(h.persona?.curp);
      const padron = normalizeSearchText(h.numero_padron);
      const barrio = normalizeSearchText(h.unidad_territorial?.nombre);
      return (
        nombreCompleto.includes(term) ||
        curp.includes(term) ||
        padron.includes(term) ||
        barrio.includes(term)
      );
    });
  }

  return list;
}

/**
 * Obtiene las autoridades firmantes del periodo activo (`GET /api/v1/autoridades-periodo`).
 * @param {{ solo_activas?: boolean }} [params]
 * @returns {Promise<import('../types/tramites.types').AutoridadPeriodo[]>}
 */
export async function getAutoridadesPeriodo(params = { solo_activas: true }) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get("/autoridades-periodo", { params });
    return Array.isArray(data) ? data : data.data || [];
  }

  await simulateNetworkDelay(90);
  const db = getMockDb();
  let list = db.autoridades_periodo
    .map((a) => hydrateAutoridad(db, a.id))
    .filter(Boolean);

  if (params.solo_activas) {
    list = list.filter((a) => Boolean(a.activo));
  }
  return list;
}

/**
 * Obtiene recibos vigentes/corregidos de Control de Caja disponibles para vincular
 * (`GET /api/v1/movimientos-financieros`).
 * @param {{ solo_vigentes?: boolean }} [params]
 * @returns {Promise<import('../types/tramites.types').MovimientoFinanciero[]>}
 */
export async function getMovimientosFinancieros(params = { solo_vigentes: true }) {
  if (!USE_MOCKS) {
    const { data } = await apiClient.get("/movimientos-financieros", { params });
    return Array.isArray(data) ? data : data.data || [];
  }

  await simulateNetworkDelay(90);
  const db = getMockDb();
  let list = [...db.movimientos_financieros];
  if (params.solo_vigentes) {
    list = list.filter(
      (m) => m.estatus === "VIGENTE" || m.estatus === "CORREGIDO"
    );
  }
  return list.sort(
    (a, b) => new Date(b.fecha_movimiento) - new Date(a.fecha_movimiento)
  );
}
