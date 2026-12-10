/**
 * Datos semilla realistas para Heroica Ciudad de Tlaxiaco, Oaxaca.
 * Esquema 100% alineado a MySQL `adm_municipal` (`periodo_id: 1`,
 * `movimientos_financieros.estatus: 'VIGENTE' | 'PENDIENTE_CANCELACION' | 'CANCELADO' | 'CORREGIDO'`,
 * y objeto `usuario` con `persona` anidada en auditoría).
 *
 * IMPORTANTE: Ningún componente visual debe importar este archivo directamente;
 * todo acceso pasa exclusivamente por `src/modules/tramites/services/`.
 */

export const ENTIDAD_ACTUAL_MOCK = {
  id: 1,
  nombre: "Heroica Ciudad de Tlaxiaco, Oaxaca",
  nombre_oficial: "H. Ayuntamiento Constitucional de Heroica Ciudad de Tlaxiaco",
  distrito: "Distrito XVI Tlaxiaco, Región Mixteca",
  periodo_activo_id: 1,
  periodo_etiqueta: "Administración Municipal 2025–2027",
};

/** @type {import('../types/tramites.types').UsuarioSistema} */
export const USUARIO_SESION_MOCK = {
  id: 101,
  username: "mcruz.ventanilla",
  cargo: "Encargada de Ventanilla — Secretaría Municipal",
  persona: {
    nombres: "Marisol",
    apellido_paterno: "Cruz",
    apellido_materno: "Bautista",
  },
};

/** @type {import('../types/tramites.types').UsuarioSistema[]} */
export const USUARIOS_SISTEMA_MOCK = [
  USUARIO_SESION_MOCK,
  {
    id: 102,
    username: "rsanchez.secretaria",
    cargo: "Secretario Municipal",
    persona: {
      nombres: "Rogelio",
      apellido_paterno: "Sánchez",
      apellido_materno: "Ortiz",
    },
  },
  {
    id: 103,
    username: "evelasco.sindicatura",
    cargo: "Síndico Procurador",
    persona: {
      nombres: "Efraín",
      apellido_paterno: "Velasco",
      apellido_materno: "Jiménez",
    },
  },
  {
    id: 104,
    username: "ireyes.ti",
    cargo: "Dirección de TI",
    persona: {
      nombres: "Irvin",
      apellido_paterno: "Reyes",
      apellido_materno: "Morales",
    },
  },
];

export const UNIDADES_TERRITORIALES_MOCK = [
  { id: 1, entidad_id: 1, nombre: "Barrio San Diego", tipo: "Barrio" },
  { id: 2, entidad_id: 1, nombre: "Barrio San Miguel", tipo: "Barrio" },
  { id: 3, entidad_id: 1, nombre: "Barrio San Nicolás", tipo: "Barrio" },
  { id: 4, entidad_id: 1, nombre: "Barrio San Bartolo", tipo: "Barrio" },
  { id: 5, entidad_id: 1, nombre: "Agencia Santa María Cuquila", tipo: "Agencia Municipal" },
  { id: 6, entidad_id: 1, nombre: "Agencia San Pedro Llano Grande", tipo: "Agencia de Policía" },
  { id: 7, entidad_id: 1, nombre: "Colonia Benito Juárez", tipo: "Colonia" },
];

/** @type {import('../types/tramites.types').Persona[]} */
export const PERSONAS_MOCK = [
  {
    id: 1,
    curp: "CUBM910415MOCRRA08",
    nombres: "María Elena",
    apellido_paterno: "Cruz",
    apellido_materno: "Bautista",
    fecha_nacimiento: "1991-04-15",
    sexo: "M",
    telefono: "9531184420",
    correo: "maria.cruz.tlx@gmail.com",
  },
  {
    id: 2,
    curp: "SAGM840822HOCLPA03",
    nombres: "Mateo",
    apellido_paterno: "Santiago",
    apellido_materno: "Gómez",
    fecha_nacimiento: "1984-08-22",
    sexo: "H",
    telefono: "9535521904",
    correo: "mateo.santiago84@hotmail.com",
  },
  {
    id: 3,
    curp: "HELC560203MOCNNA01",
    nombres: "Catalina",
    apellido_paterno: "Hernández",
    apellido_materno: "López",
    fecha_nacimiento: "1956-02-03",
    sexo: "M",
    telefono: "9531048891",
    correo: null,
  },
  {
    id: 4,
    curp: "MORJ981110HOCZRA05",
    nombres: "Javier",
    apellido_paterno: "Morales",
    apellido_materno: "Reyes",
    fecha_nacimiento: "1998-11-10",
    sexo: "H",
    telefono: "9531297732",
    correo: "jmorales.reyes@outlook.com",
  },
  {
    id: 5,
    curp: "VAOF770629HOCMSA09",
    nombres: "Fidel",
    apellido_paterno: "Vásquez",
    apellido_materno: "Ortiz",
    fecha_nacimiento: "1977-06-29",
    sexo: "H",
    telefono: "9531406523",
    correo: "fidel.vasquez.cuquila@gmail.com",
  },
  {
    id: 6,
    curp: "GAML020119MOCPAA04",
    nombres: "Lucía",
    apellido_paterno: "García",
    apellido_materno: "Mendoza",
    fecha_nacimiento: "2002-01-19",
    sexo: "M",
    telefono: "9531673012",
    correo: "lucia.gmendoza@gmail.com",
  },
  {
    id: 7,
    curp: "PECA880914HOCRNA02",
    nombres: "Ángel",
    apellido_paterno: "Pérez",
    apellido_materno: "Caballero",
    fecha_nacimiento: "1988-09-14",
    sexo: "H",
    telefono: "9531095541",
    correo: "angel.caballero@yahoo.com.mx",
  },
  {
    id: 8,
    curp: "ZURS611208MOCLSA07",
    nombres: "Soledad",
    apellido_paterno: "Zurita",
    apellido_materno: "Sánchez",
    fecha_nacimiento: "1961-12-08",
    sexo: "M",
    telefono: "9535520811",
    correo: null,
  },
  // Personas que fungen como Autoridades del Periodo
  {
    id: 50,
    curp: "SAOR750312HOCNGA06",
    nombres: "Rogelio",
    apellido_paterno: "Sánchez",
    apellido_materno: "Ortiz",
    fecha_nacimiento: "1975-03-12",
    sexo: "H",
    telefono: "9535520010",
    correo: "secretaria@tlaxiaco.gob.mx",
  },
  {
    id: 51,
    curp: "APMV690725HOCPRA01",
    nombres: "Víctor Manuel",
    apellido_paterno: "Aparicio",
    apellido_materno: "Mendoza",
    fecha_nacimiento: "1969-07-25",
    sexo: "H",
    telefono: "9535520001",
    correo: "presidencia@tlaxiaco.gob.mx",
  },
  {
    id: 52,
    curp: "VEJE800518HOCLFA04",
    nombres: "Efraín",
    apellido_paterno: "Velasco",
    apellido_materno: "Jiménez",
    fecha_nacimiento: "1980-05-18",
    sexo: "H",
    telefono: "9535520005",
    correo: "sindicatura@tlaxiaco.gob.mx",
  },
];

/** @type {import('../types/tramites.types').Habitante[]} */
export const HABITANTES_MOCK = [
  {
    id: 1,
    entidad_id: 1,
    persona_id: 1,
    unidad_territorial_id: 1,
    numero_padron: "PAD-TLX-00142",
    estatus: "ACTIVO",
    sujeto_obligaciones: true,
  },
  {
    id: 2,
    entidad_id: 1,
    persona_id: 2,
    unidad_territorial_id: 2,
    numero_padron: "PAD-TLX-00218",
    estatus: "ACTIVO",
    sujeto_obligaciones: true,
  },
  {
    id: 3,
    entidad_id: 1,
    persona_id: 3,
    unidad_territorial_id: 3,
    numero_padron: "PAD-TLX-00059",
    estatus: "ACTIVO",
    sujeto_obligaciones: false,
  },
  {
    id: 4,
    entidad_id: 1,
    persona_id: 4,
    unidad_territorial_id: 7,
    numero_padron: "PAD-TLX-00487",
    estatus: "ACTIVO",
    sujeto_obligaciones: true,
  },
  {
    id: 5,
    entidad_id: 1,
    persona_id: 5,
    unidad_territorial_id: 5,
    numero_padron: "PAD-TLX-00311",
    estatus: "ACTIVO",
    sujeto_obligaciones: true,
  },
  {
    id: 6,
    entidad_id: 1,
    persona_id: 6,
    unidad_territorial_id: 4,
    numero_padron: "PAD-TLX-00604",
    estatus: "ACTIVO",
    sujeto_obligaciones: false,
  },
  {
    id: 7,
    entidad_id: 1,
    persona_id: 7,
    unidad_territorial_id: 6,
    numero_padron: "PAD-TLX-00390",
    estatus: "MIGRANTE",
    sujeto_obligaciones: true,
  },
  {
    id: 8,
    entidad_id: 1,
    persona_id: 8,
    unidad_territorial_id: 1,
    numero_padron: "PAD-TLX-00084",
    estatus: "ACTIVO",
    sujeto_obligaciones: false,
  },
];

/** @type {import('../types/tramites.types').AutoridadPeriodo[]} */
export const AUTORIDADES_PERIODO_MOCK = [
  {
    id: 1,
    periodo_id: 1,
    persona_id: 50,
    cargo: "Secretario Municipal",
    firma_url: null,
    activo: true,
  },
  {
    id: 2,
    periodo_id: 1,
    persona_id: 51,
    cargo: "Presidente Municipal Constitucional",
    firma_url: null,
    activo: true,
  },
  {
    id: 3,
    periodo_id: 1,
    persona_id: 52,
    cargo: "Síndico Procurador",
    firma_url: null,
    activo: true,
  },
];

/** @type {import('../types/tramites.types').TipoTramite[]} */
export const TIPOS_TRAMITE_MOCK = [
  {
    id: 1,
    entidad_id: 1,
    nombre: "Constancia de Origen y Vecindad",
    descripcion:
      "Acredita que la persona solicitante es originaria y vecina con residencia efectiva dentro de la jurisdicción municipal.",
    prefijo_folio: "CORI",
    costo_base: 120.0,
    requiere_pago: true,
    requiere_autorizacion: true,
    activo: true,
  },
  {
    id: 2,
    entidad_id: 1,
    nombre: "Constancia de Vecindad / Residencia",
    descripcion:
      "Hace constar el domicilio actual y tiempo de residencia continua del habitante para trámites oficiales o de servicios.",
    prefijo_folio: "CVEC",
    costo_base: 95.0,
    requiere_pago: true,
    requiere_autorizacion: false,
    activo: true,
  },
  {
    id: 3,
    entidad_id: 1,
    nombre: "Constancia de Identidad",
    descripcion:
      "Certifica y acredita la identidad oficial de la persona solicitante mediante cotejo documental y validación en el padrón municipal.",
    prefijo_folio: "CIDE",
    costo_base: 110.0,
    requiere_pago: true,
    requiere_autorizacion: true,
    activo: true,
  },
  {
    id: 4,
    entidad_id: 1,
    nombre: "Constancia de Buena Conducta",
    descripcion:
      "Acredita que el habitante ha observado un comportamiento cívico honorable y no registra faltas administrativas graves.",
    prefijo_folio: "CBCO",
    costo_base: 100.0,
    requiere_pago: true,
    requiere_autorizacion: false,
    activo: true,
  },
  {
    id: 5,
    entidad_id: 1,
    nombre: "Constancia de Escasos Recursos",
    descripcion:
      "Documento social sin costo para gestionar becas educativas, atención médica o programas asistenciales.",
    prefijo_folio: "CESC",
    costo_base: 0.0,
    requiere_pago: false,
    requiere_autorizacion: false,
    activo: true,
  },
  {
    id: 6,
    entidad_id: 1,
    nombre: "Constancia de Posesión de Solar Urbano",
    descripcion:
      "Reconocimiento administrativo de posesión pacífica y continua sobre predio o solar dentro de barrios y agencias.",
    prefijo_folio: "CPOS",
    costo_base: 350.0,
    requiere_pago: true,
    requiere_autorizacion: true,
    activo: true,
  },
];

/** @type {import('../types/tramites.types').PlantillaDocumento[]} */
export const PLANTILLAS_DOCUMENTO_MOCK = [
  {
    id: 10,
    tipo_tramite_id: 1,
    version: 1,
    activa: false,
    creado_por: 102,
    created_at: "2026-10-05T09:00:00",
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">El suscrito <strong>{{autoridad}}</strong> ({{cargo_autoridad}}) de <strong>{{entidad}}</strong> hace constar que <strong>{{nombre}}</strong> (CURP: {{curp}}) es originario y vecino de {{unidad_territorial}}.</p>
<p style="text-align:justify; line-height:1.8;">Expedida el {{fecha}}.</p>`,
  },
  {
    id: 1,
    tipo_tramite_id: 1,
    version: 2,
    activa: true,
    creado_por: 102,
    created_at: "2026-11-15T10:00:00",
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}<br/><strong>ASUNTO:</strong> CONSTANCIA DE ORIGEN Y VECINDAD</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">El que suscribe, <strong>{{autoridad}}</strong>, en su carácter de <strong>{{cargo_autoridad}}</strong> del Honorable Ayuntamiento Constitucional de <strong>{{entidad}}</strong>, en uso de las facultades conferidas por la Ley Orgánica Municipal del Estado de Oaxaca,</p>
<h3 style="text-align:center; letter-spacing:3px; margin:20px 0;">HACE CONSTAR</h3>
<p style="text-align:justify; line-height:1.8;">Que el(la) C. <strong>{{nombre}}</strong>, con Clave Única de Registro de Población (CURP) <strong>{{curp}}</strong>, es originario(a) y vecino(a) de <strong>{{unidad_territorial}}</strong>, perteneciente al Municipio de <strong>{{entidad}}</strong>, encontrándose debidamente inscrito(a) en el Padrón Municipal y observando buena conducta comunitaria.</p>
<p style="text-align:justify; line-height:1.8;">A petición de la parte interesada para fines de <em>{{uso_constancia}}</em>, se extiende la presente en la <strong>{{entidad}}</strong>, con fecha <strong>{{fecha}}</strong>.</p>`,
  },
  {
    id: 2,
    tipo_tramite_id: 2,
    version: 1,
    activa: true,
    creado_por: 102,
    created_at: "2026-11-10T09:30:00",
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}<br/><strong>ASUNTO:</strong> CONSTANCIA DE VECINDAD Y RESIDENCIA</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">La Secretaría Municipal de <strong>{{entidad}}</strong>, por conducto de <strong>{{autoridad}}</strong> (<strong>{{cargo_autoridad}}</strong>),</p>
<h3 style="text-align:center; letter-spacing:3px; margin:20px 0;">HACE CONSTAR</h3>
<p style="text-align:justify; line-height:1.8;">Que el(la) C. <strong>{{nombre}}</strong>, identificado(a) con CURP <strong>{{curp}}</strong>, tiene su domicilio establecido y residencia efectiva en <strong>{{unidad_territorial}}</strong>, dentro de la demarcación territorial de <strong>{{entidad}}</strong>, conforme a los registros y comprobantes exhibidos ante esta autoridad.</p>
<p style="text-align:justify; line-height:1.8;">Se expide la presente constancia para fines de <em>{{uso_constancia}}</em> en <strong>{{entidad}}</strong>, a <strong>{{fecha}}</strong>.</p>`,
  },
  {
    id: 3,
    tipo_tramite_id: 3,
    version: 1,
    activa: true,
    creado_por: 102,
    created_at: "2026-11-10T11:15:00",
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}<br/><strong>ASUNTO:</strong> CONSTANCIA DE IDENTIDAD</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">El(la) suscrito(a) <strong>{{autoridad}}</strong>, <strong>{{cargo_autoridad}}</strong> del H. Ayuntamiento de <strong>{{entidad}}</strong>,</p>
<h3 style="text-align:center; letter-spacing:3px; margin:20px 0;">CERTIFICA Y HACE CONSTAR</h3>
<p style="text-align:justify; line-height:1.8;">Que compareció ante esta oficina municipal el(la) C. <strong>{{nombre}}</strong>, con CURP <strong>{{curp}}</strong> y domicilio en <strong>{{unidad_territorial}}</strong>, cuya identidad ha quedado plenamente acreditada mediante documentación oficial probatoria y los registros del padrón de esta comunidad.</p>
<p style="text-align:justify; line-height:1.8;">Se extiende la presente para <em>{{uso_constancia}}</em> en <strong>{{entidad}}</strong>, a <strong>{{fecha}}</strong>.</p>`,
  },
  {
    id: 4,
    tipo_tramite_id: 4,
    version: 1,
    activa: true,
    creado_por: 102,
    created_at: "2026-11-12T12:00:00",
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}<br/><strong>ASUNTO:</strong> CONSTANCIA DE BUENA CONDUCTA</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">Quien suscribe, <strong>{{autoridad}}</strong> (<strong>{{cargo_autoridad}}</strong>) de <strong>{{entidad}}</strong>, hace constar que el(la) C. <strong>{{nombre}}</strong> (CURP: <strong>{{curp}}</strong>), vecino(a) de <strong>{{unidad_territorial}}</strong>, durante su estancia en este municipio ha demostrado ser una persona respetuosa de las leyes, bandos municipales y normas de convivencia comunitaria.</p>
<p style="text-align:justify; line-height:1.8;">Expedida a solicitud del(la) interesado(a) para <em>{{uso_constancia}}</em> en <strong>{{entidad}}</strong>, el día <strong>{{fecha}}</strong>.</p>`,
  },
  {
    id: 5,
    tipo_tramite_id: 5,
    version: 1,
    activa: true,
    creado_por: 102,
    created_at: "2026-11-14T08:45:00",
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}<br/><strong>ASUNTO:</strong> CONSTANCIA DE ESCASOS RECURSOS</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">Por medio de la presente, <strong>{{autoridad}}</strong>, <strong>{{cargo_autoridad}}</strong> de <strong>{{entidad}}</strong>, hace constar que el(la) C. <strong>{{nombre}}</strong>, con CURP <strong>{{curp}}</strong> y domicilio en <strong>{{unidad_territorial}}</strong>, percibe ingresos económicos limitados dedicados al sustento básico familiar.</p>
<p style="text-align:justify; line-height:1.8;">Se expide sin costo municipal para <em>{{uso_constancia}}</em> en <strong>{{entidad}}</strong>, a <strong>{{fecha}}</strong>.</p>`,
  },
  {
    id: 6,
    tipo_tramite_id: 6,
    version: 1,
    activa: true,
    creado_por: 103,
    created_at: "2026-11-18T13:20:00",
    contenido_html: `<p style="text-align:right;"><strong>FOLIO:</strong> {{folio}}<br/><strong>ASUNTO:</strong> CONSTANCIA DE POSESIÓN DE SOLAR URBANO</p>
<p><strong>A QUIEN CORRESPONDA:</strong></p>
<p style="text-align:justify; line-height:1.8;">En <strong>{{entidad}}</strong>, <strong>{{autoridad}}</strong> (<strong>{{cargo_autoridad}}</strong>) hace constar que según los antecedentes administrativos obrantes en esta Sindicatura y Secretaría Municipal, el(la) C. <strong>{{nombre}}</strong> (CURP: <strong>{{curp}}</strong>), vecino(a) de <strong>{{unidad_territorial}}</strong>, detenta la posesión pacífica, pública y continua del solar descrito en su expediente.</p>
<p style="text-align:justify; line-height:1.8;">Dada en el Palacio Municipal de <strong>{{entidad}}</strong> para <em>{{uso_constancia}}</em>, a <strong>{{fecha}}</strong>.</p>`,
  },
];

/**
 * ENUM estricto en MySQL `movimientos_financieros`:
 * 'VIGENTE' | 'PENDIENTE_CANCELACION' | 'CANCELADO' | 'CORREGIDO'
 * @type {import('../types/tramites.types').MovimientoFinanciero[]}
 */
export const MOVIMIENTOS_FINANCIEROS_MOCK = [
  {
    id: 501,
    folio_recibo: "RCJ-2026-0412",
    monto: 120.0,
    estatus: "VIGENTE",
    fecha_movimiento: "2026-12-03T10:25:00",
  },
  {
    id: 502,
    folio_recibo: "RCJ-2026-0419",
    monto: 95.0,
    estatus: "VIGENTE",
    fecha_movimiento: "2026-12-05T11:40:00",
  },
  {
    id: 503,
    folio_recibo: "RCJ-2026-0425",
    monto: 350.0,
    estatus: "VIGENTE",
    fecha_movimiento: "2026-12-07T09:50:00",
  },
  {
    id: 505,
    folio_recibo: "RCJ-2026-0438",
    monto: 100.0,
    estatus: "VIGENTE",
    fecha_movimiento: "2026-12-09T09:10:00",
  },
  {
    id: 506,
    folio_recibo: "RCJ-2026-0440",
    monto: 120.0,
    estatus: "VIGENTE",
    fecha_movimiento: "2026-12-09T11:30:00",
  },
  {
    id: 507,
    folio_recibo: "RCJ-2026-0444",
    monto: 110.0,
    estatus: "VIGENTE",
    fecha_movimiento: "2026-12-09T13:15:00",
  },
];

/** @type {import('../types/tramites.types').Tramite[]} */
export const TRAMITES_MOCK = [
  {
    id: 1,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 1,
    plantilla_id: 1,
    habitante_id: 1,
    autoridad_firmante_id: 1,
    folio: "CORI-2026-0001",
    estatus: "COMPLETADO",
    datos_capturados: {
      lugar_nacimiento: "Barrio San Diego, Heroica Ciudad de Tlaxiaco",
      anios_residencia: 34,
      uso_constancia: "Trámite de pasaporte ante SRE",
      observaciones: "Presentó acta de nacimiento certificada y recibo de agua al corriente.",
    },
    monto_aplicado: 120.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: 501,
    pdf_ruta: "/storage/constancias/2026/CORI-2026-0001.pdf",
    usuario_registro_id: 101,
    usuario_resolucion_id: 102,
    motivo_resolucion: "Documentación completa y cotejada con el padrón municipal.",
    fecha_solicitud: "2026-12-03T10:15:00",
    fecha_resolucion: "2026-12-03T14:20:00",
  },
  {
    id: 2,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 2,
    plantilla_id: 2,
    habitante_id: 2,
    autoridad_firmante_id: 1,
    folio: "CVEC-2026-0001",
    estatus: "COMPLETADO",
    datos_capturados: {
      domicilio_actual: "Calle Independencia #42, Barrio San Miguel",
      anios_residencia: 15,
      uso_constancia: "Trámite bancario",
      observaciones: "Validado con croquis domiciliario.",
    },
    monto_aplicado: 95.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: 502,
    pdf_ruta: "/storage/constancias/2026/CVEC-2026-0001.pdf",
    usuario_registro_id: 101,
    usuario_resolucion_id: 102,
    motivo_resolucion: "Expedida y entregada en ventanilla con sello oficial.",
    fecha_solicitud: "2026-12-05T11:30:00",
    fecha_resolucion: "2026-12-05T13:10:00",
  },
  {
    id: 3,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 1,
    plantilla_id: 1,
    habitante_id: 3,
    autoridad_firmante_id: 1,
    folio: "CORI-2026-0002",
    estatus: "AUTORIZADO",
    datos_capturados: {
      lugar_nacimiento: "Barrio San Nicolás, Heroica Ciudad de Tlaxiaco",
      anios_residencia: 70,
      uso_constancia: "Programas sociales / Bienestar",
      observaciones: "Adulta mayor acompañada de familiar.",
    },
    monto_aplicado: 0.0,
    exento_pago: true,
    motivo_exencion:
      "Persona adulta mayor de 70 años en situación vulnerable (Acuerdo de Cabildo 04/2026).",
    movimiento_caja_id: null,
    pdf_ruta: null,
    usuario_registro_id: 101,
    usuario_resolucion_id: 102,
    motivo_resolucion: "Autorizado por Secretaría Municipal; pendiente impresión y firma autógrafa.",
    fecha_solicitud: "2026-12-06T09:45:00",
    fecha_resolucion: "2026-12-06T12:05:00",
  },
  {
    id: 4,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 6,
    plantilla_id: 6,
    habitante_id: 5,
    autoridad_firmante_id: 3,
    folio: "CPOS-2026-0001",
    estatus: "EN_REVISION",
    datos_capturados: {
      ubicacion_predio: "Paraje Cruz Llorada, Agencia Santa María Cuquila",
      superficie_m2: 310,
      colindancias:
        "Norte: 15.5m con camino vecinal; Sur: 15.5m con C. Arnulfo Ortiz; Oriente: 20m con barranca; Poniente: 20m con C. Rosa Cruz.",
      uso_constancia: "Regularización de contrato de energía eléctrica ante CFE",
      observaciones: "Se turnó expediente a Sindicatura para cotejo con agente municipal.",
    },
    monto_aplicado: 350.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: 503,
    pdf_ruta: null,
    usuario_registro_id: 101,
    usuario_resolucion_id: null,
    motivo_resolucion: null,
    fecha_solicitud: "2026-12-07T09:30:00",
    fecha_resolucion: null,
  },
  {
    id: 5,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 5,
    plantilla_id: 5,
    habitante_id: 6,
    autoridad_firmante_id: 1,
    folio: "CESC-2026-0001",
    estatus: "COMPLETADO",
    datos_capturados: {
      ocupacion: "Estudiante universitaria / apoyo familiar en artesanía",
      ingreso_mensual_aprox: 3400,
      dependientes_economicos: 3,
      uso_constancia: "Inscripción o beca escolar",
    },
    monto_aplicado: 0.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: null,
    pdf_ruta: "/storage/constancias/2026/CESC-2026-0001.pdf",
    usuario_registro_id: 101,
    usuario_resolucion_id: 102,
    motivo_resolucion: "Trámite gratuito expedido satisfactoriamente.",
    fecha_solicitud: "2026-12-07T12:10:00",
    fecha_resolucion: "2026-12-07T14:00:00",
  },
  {
    id: 6,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 3,
    plantilla_id: 3,
    habitante_id: 4,
    autoridad_firmante_id: 1,
    folio: "CIDE-2026-0001",
    estatus: "PENDIENTE",
    datos_capturados: {
      testigo_uno: "Mateo Santiago Gómez",
      testigo_dos: "María Elena Cruz Bautista",
      uso_constancia: "Aclaración de acta en Registro Civil",
      observaciones: "Ciudadano acudió a Tesorería; pendiente liquidación en caja.",
    },
    monto_aplicado: 110.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: null,
    pdf_ruta: null,
    usuario_registro_id: 101,
    usuario_resolucion_id: null,
    motivo_resolucion: null,
    fecha_solicitud: "2026-12-08T13:05:00",
    fecha_resolucion: null,
  },
  {
    id: 7,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 6,
    plantilla_id: 6,
    habitante_id: 7,
    autoridad_firmante_id: 3,
    folio: "CPOS-2026-0002",
    estatus: "RECHAZADO",
    datos_capturados: {
      ubicacion_predio: "Paraje El Mirador, Agencia San Pedro Llano Grande",
      superficie_m2: 500,
      colindancias: "Sin medidas precisas ni conformidad de colindantes.",
      uso_constancia: "Trámite particular ante notaría pública",
    },
    monto_aplicado: 0.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: null,
    pdf_ruta: null,
    usuario_registro_id: 101,
    usuario_resolucion_id: 103,
    motivo_resolucion:
      "No presentó acta de conformidad de colindantes ni visto bueno del Agente de Policía de San Pedro Llano Grande.",
    fecha_solicitud: "2026-12-04T10:00:00",
    fecha_resolucion: "2026-12-06T16:30:00",
  },
  {
    id: 8,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 4,
    plantilla_id: 4,
    habitante_id: 1,
    autoridad_firmante_id: 1,
    folio: "CBCO-2026-0001",
    estatus: "AUTORIZADO",
    datos_capturados: {
      ocupacion: "Contadora privada",
      uso_constancia: "Trámite laboral",
    },
    monto_aplicado: 100.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: 505,
    pdf_ruta: null,
    usuario_registro_id: 101,
    usuario_resolucion_id: 102,
    motivo_resolucion: "Pago verificado y sin antecedentes en juzgado cívico.",
    fecha_solicitud: "2026-12-09T09:05:00",
    fecha_resolucion: "2026-12-09T10:15:00",
  },
  {
    id: 9,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 2,
    plantilla_id: 2,
    habitante_id: 8,
    autoridad_firmante_id: 1,
    folio: "CVEC-2026-0002",
    estatus: "CANCELADO",
    datos_capturados: {
      domicilio_actual: "Calle Colón #9, Barrio San Diego",
      anios_residencia: 40,
      uso_constancia: "Trámite ante IMSS / ISSSTE",
    },
    monto_aplicado: 95.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: null,
    pdf_ruta: null,
    usuario_registro_id: 101,
    usuario_resolucion_id: 101,
    motivo_resolucion:
      "La solicitante pidió cancelar el folio porque requería Constancia de Origen y Vecindad en su lugar.",
    fecha_solicitud: "2026-12-08T10:20:00",
    fecha_resolucion: "2026-12-08T10:45:00",
  },
  {
    id: 10,
    entidad_id: 1,
    periodo_id: 1,
    tipo_tramite_id: 1,
    plantilla_id: 1,
    habitante_id: 8,
    autoridad_firmante_id: 2,
    folio: "CORI-2026-0003",
    estatus: "PENDIENTE",
    datos_capturados: {
      lugar_nacimiento: "Barrio San Diego, Heroica Ciudad de Tlaxiaco",
      anios_residencia: 65,
      uso_constancia: "Escrituración notarial en Huajuapan de León",
      observaciones: "Recibo de caja RCJ-2026-0440 vigente; pendiente firma de Presidencia.",
    },
    monto_aplicado: 120.0,
    exento_pago: false,
    motivo_exencion: null,
    movimiento_caja_id: 506,
    pdf_ruta: null,
    usuario_registro_id: 101,
    usuario_resolucion_id: null,
    motivo_resolucion: null,
    fecha_solicitud: "2026-12-09T11:25:00",
    fecha_resolucion: null,
  },
];

/** @type {import('../types/tramites.types').TramiteEvidencia[]} */
export const TRAMITE_EVIDENCIAS_MOCK = [
  {
    id: 1,
    tramite_id: 1,
    nombre_original: "INE_Maria_Elena_Cruz.pdf",
    ruta_archivo: "/storage/evidencias/1/INE_Maria_Elena_Cruz.pdf",
    tipo_mime: "application/pdf",
    tamano_bytes: 428500,
    subido_por: 101,
    created_at: "2026-12-03T10:16:00",
  },
  {
    id: 2,
    tramite_id: 1,
    nombre_original: "Acta_Nacimiento_Certificada.pdf",
    ruta_archivo: "/storage/evidencias/1/Acta_Nacimiento_Certificada.pdf",
    tipo_mime: "application/pdf",
    tamano_bytes: 612300,
    subido_por: 101,
    created_at: "2026-12-03T10:16:20",
  },
  {
    id: 3,
    tramite_id: 2,
    nombre_original: "Recibo_CFE_Dic2026.jpg",
    ruta_archivo: "/storage/evidencias/2/Recibo_CFE_Dic2026.jpg",
    tipo_mime: "image/jpeg",
    tamano_bytes: 284120,
    subido_por: 101,
    created_at: "2026-12-05T11:31:00",
  },
  {
    id: 4,
    tramite_id: 3,
    nombre_original: "Credencial_INAPAM_Catalina.jpg",
    ruta_archivo: "/storage/evidencias/3/Credencial_INAPAM_Catalina.jpg",
    tipo_mime: "image/jpeg",
    tamano_bytes: 319400,
    subido_por: 101,
    created_at: "2026-12-06T09:46:00",
  },
  {
    id: 5,
    tramite_id: 4,
    nombre_original: "Croquis_Solar_Cuquila.pdf",
    ruta_archivo: "/storage/evidencias/4/Croquis_Solar_Cuquila.pdf",
    tipo_mime: "application/pdf",
    tamano_bytes: 845900,
    subido_por: 101,
    created_at: "2026-12-07T09:32:00",
  },
  {
    id: 6,
    tramite_id: 4,
    nombre_original: "Visto_Bueno_Agente_Cuquila.pdf",
    ruta_archivo: "/storage/evidencias/4/Visto_Bueno_Agente_Cuquila.pdf",
    tipo_mime: "application/pdf",
    tamano_bytes: 530100,
    subido_por: 101,
    created_at: "2026-12-07T09:33:00",
  },
  {
    id: 7,
    tramite_id: 6,
    nombre_original: "INE_Testigos_Comparecencia.pdf",
    ruta_archivo: "/storage/evidencias/6/INE_Testigos_Comparecencia.pdf",
    tipo_mime: "application/pdf",
    tamano_bytes: 718000,
    subido_por: 101,
    created_at: "2026-12-08T13:06:00",
  },
  {
    id: 8,
    tramite_id: 10,
    nombre_original: "INE_y_Predial_Soledad_Zurita.pdf",
    ruta_archivo: "/storage/evidencias/10/INE_y_Predial_Soledad_Zurita.pdf",
    tipo_mime: "application/pdf",
    tamano_bytes: 492800,
    subido_por: 101,
    created_at: "2026-12-09T11:26:00",
  },
];

/** @type {import('../types/tramites.types').TramiteHistorialEstado[]} */
export const TRAMITE_HISTORIAL_ESTADOS_MOCK = [
  {
    id: 1,
    tramite_id: 1,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Recepción de solicitud en ventanilla y carga de evidencias.",
    created_at: "2026-12-03T10:15:00",
  },
  {
    id: 2,
    tramite_id: 1,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "AUTORIZADO",
    usuario_id: 102,
    motivo: "Recibo vigente RCJ-2026-0412 confirmado y arraigo validado en padrón.",
    created_at: "2026-12-03T12:30:00",
  },
  {
    id: 3,
    tramite_id: 1,
    estatus_anterior: "AUTORIZADO",
    estatus_nuevo: "COMPLETADO",
    usuario_id: 102,
    motivo: "Constancia impresa, sellada y entregada a la ciudadana.",
    created_at: "2026-12-03T14:20:00",
  },
  {
    id: 4,
    tramite_id: 2,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Solicitud registrada con recibo vigente RCJ-2026-0419.",
    created_at: "2026-12-05T11:30:00",
  },
  {
    id: 5,
    tramite_id: 2,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "COMPLETADO",
    usuario_id: 102,
    motivo: "Trámite no requiere autorización adicional; constancia expedida.",
    created_at: "2026-12-05T13:10:00",
  },
  {
    id: 6,
    tramite_id: 3,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Registro con solicitud de exención de pago por adulto mayor.",
    created_at: "2026-12-06T09:45:00",
  },
  {
    id: 7,
    tramite_id: 3,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "AUTORIZADO",
    usuario_id: 102,
    motivo: "Se aprueba exención y se autoriza expedición de constancia.",
    created_at: "2026-12-06T12:05:00",
  },
  {
    id: 8,
    tramite_id: 4,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Recepción de expediente de solar urbano con recibo vigente RCJ-2026-0425.",
    created_at: "2026-12-07T09:30:00",
  },
  {
    id: 9,
    tramite_id: 4,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "EN_REVISION",
    usuario_id: 103,
    motivo: "En revisión jurídica y cotejo de colindancias por Sindicatura.",
    created_at: "2026-12-07T13:45:00",
  },
  {
    id: 10,
    tramite_id: 5,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Solicitud de constancia gratuita para beca universitaria.",
    created_at: "2026-12-07T12:10:00",
  },
  {
    id: 11,
    tramite_id: 5,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "COMPLETADO",
    usuario_id: 102,
    motivo: "Expedida y entregada a la interesada.",
    created_at: "2026-12-07T14:00:00",
  },
  {
    id: 12,
    tramite_id: 6,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Solicitud registrada; pendiente pago de derechos en Control de Caja.",
    created_at: "2026-12-08T13:05:00",
  },
  {
    id: 13,
    tramite_id: 7,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Ingreso de solicitud de constancia de posesión.",
    created_at: "2026-12-04T10:00:00",
  },
  {
    id: 14,
    tramite_id: 7,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "EN_REVISION",
    usuario_id: 103,
    motivo: "Revisión de requisitos técnicos de Sindicatura.",
    created_at: "2026-12-05T09:20:00",
  },
  {
    id: 15,
    tramite_id: 7,
    estatus_anterior: "EN_REVISION",
    estatus_nuevo: "RECHAZADO",
    usuario_id: 103,
    motivo:
      "No presentó acta de conformidad de colindantes ni visto bueno del Agente de Policía de San Pedro Llano Grande.",
    created_at: "2026-12-06T16:30:00",
  },
  {
    id: 16,
    tramite_id: 8,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Registro inicial con recibo vigente RCJ-2026-0438.",
    created_at: "2026-12-09T09:05:00",
  },
  {
    id: 17,
    tramite_id: 8,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "AUTORIZADO",
    usuario_id: 102,
    motivo: "Pago verificado y sin antecedentes en juzgado cívico.",
    created_at: "2026-12-09T10:15:00",
  },
  {
    id: 18,
    tramite_id: 9,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Solicitud capturada en ventanilla.",
    created_at: "2026-12-08T10:20:00",
  },
  {
    id: 19,
    tramite_id: 9,
    estatus_anterior: "PENDIENTE",
    estatus_nuevo: "CANCELADO",
    usuario_id: 101,
    motivo:
      "La solicitante pidió cancelar el folio porque requería Constancia de Origen y Vecindad en su lugar.",
    created_at: "2026-12-08T10:45:00",
  },
  {
    id: 20,
    tramite_id: 10,
    estatus_anterior: null,
    estatus_nuevo: "PENDIENTE",
    usuario_id: 101,
    motivo: "Solicitud registrada con recibo vigente RCJ-2026-0440.",
    created_at: "2026-12-09T11:25:00",
  },
];

const LEGACY_STORAGE_KEYS = [
  "erp_municipal_modulo_tramites_v1",
  "erp_municipal_modulo_tramites_v2",
];
const MOCK_STORAGE_KEY = "erp_municipal_modulo_tramites_v3";

function buildInitialMockDb() {
  return {
    entidad: ENTIDAD_ACTUAL_MOCK,
    usuario_sesion: USUARIO_SESION_MOCK,
    usuarios: USUARIOS_SISTEMA_MOCK,
    unidades_territoriales: UNIDADES_TERRITORIALES_MOCK,
    personas: PERSONAS_MOCK,
    habitantes: HABITANTES_MOCK,
    autoridades_periodo: AUTORIDADES_PERIODO_MOCK,
    tipos_tramite: TIPOS_TRAMITE_MOCK,
    plantillas_documento: PLANTILLAS_DOCUMENTO_MOCK,
    movimientos_financieros: MOVIMIENTOS_FINANCIEROS_MOCK,
    tramites: TRAMITES_MOCK,
    tramite_evidencias: TRAMITE_EVIDENCIAS_MOCK,
    tramite_historial_estados: TRAMITE_HISTORIAL_ESTADOS_MOCK,
  };
}

export function getMockDb() {
  try {
    LEGACY_STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    const raw = localStorage.getItem(MOCK_STORAGE_KEY);
    if (!raw) {
      const seed = buildInitialMockDb();
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed?.tramites) || !Array.isArray(parsed?.habitantes)) {
      const seed = buildInitialMockDb();
      localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return parsed;
  } catch {
    return buildInitialMockDb();
  }
}

export function saveMockDb(db) {
  try {
    localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn("No fue posible persistir mock DB en localStorage:", err);
  }
  return db;
}

export function hydrateUsuario(db, usuarioId) {
  if (!usuarioId) return null;
  const found = db.usuarios.find((u) => Number(u.id) === Number(usuarioId));
  if (!found) {
    return {
      id: Number(usuarioId),
      username: `usuario_${usuarioId}`,
      cargo: "Operador Municipal",
      persona: {
        nombres: "Usuario",
        apellido_paterno: `#${usuarioId}`,
        apellido_materno: "",
      },
    };
  }
  return found;
}

export function hydrateHabitante(db, habitanteId) {
  const hab = db.habitantes.find((h) => Number(h.id) === Number(habitanteId));
  if (!hab) return null;
  const persona = db.personas.find((p) => Number(p.id) === Number(hab.persona_id)) || null;
  const unidad_territorial =
    db.unidades_territoriales.find(
      (u) => Number(u.id) === Number(hab.unidad_territorial_id)
    ) || null;
  return {
    ...hab,
    persona,
    unidad_territorial,
  };
}

export function hydrateAutoridad(db, autoridadId) {
  if (!autoridadId) return null;
  const aut = db.autoridades_periodo.find((a) => Number(a.id) === Number(autoridadId));
  if (!aut) return null;
  const persona = db.personas.find((p) => Number(p.id) === Number(aut.persona_id)) || null;
  return {
    ...aut,
    persona,
  };
}

export function hydrateTramite(db, tramite) {
  if (!tramite) return null;
  const tipo_tramite =
    db.tipos_tramite.find((t) => Number(t.id) === Number(tramite.tipo_tramite_id)) || null;
  const habitante = hydrateHabitante(db, tramite.habitante_id);
  const autoridad_firmante = hydrateAutoridad(db, tramite.autoridad_firmante_id);
  const movimiento_caja = tramite.movimiento_caja_id
    ? db.movimientos_financieros.find(
        (m) => Number(m.id) === Number(tramite.movimiento_caja_id)
      ) || null
    : null;
  const usuario_registro = hydrateUsuario(db, tramite.usuario_registro_id);
  const usuario_resolucion = tramite.usuario_resolucion_id
    ? hydrateUsuario(db, tramite.usuario_resolucion_id)
    : null;

  const evidencias = db.tramite_evidencias
    .filter((ev) => Number(ev.tramite_id) === Number(tramite.id))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .map((ev) => ({
      ...ev,
      usuario: hydrateUsuario(db, ev.subido_por),
    }));

  const historial_estados = db.tramite_historial_estados
    .filter((h) => Number(h.tramite_id) === Number(tramite.id))
    .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
    .map((h) => ({
      ...h,
      usuario: hydrateUsuario(db, h.usuario_id),
    }));

  return {
    ...tramite,
    tipo_tramite,
    habitante,
    autoridad_firmante,
    movimiento_caja,
    usuario_registro,
    usuario_resolucion,
    evidencias,
    historial_estados,
  };
}
