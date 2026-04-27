export type EstadoConciliacion =
  | 'conciliado'
  | 'parcial'
  | 'no_encontrado'
  | 'posible_duplicado'

export type Periodo = 'feb' | 'mar' | 'abr'

export interface FilaConciliacion {
  id: string
  factura: string
  cliente: string
  fecha: string
  monto: number
  transaccionBanco: string | null
  estado: EstadoConciliacion
  confianza: number
  rfc: string
  descripcion: string
  referencia: string | null
  cuentaContraparte: string | null
  periodo: Periodo
}

export interface LogAuditoria {
  id: string
  timestamp: string
  accion: string
  entrada: string
  salida: string
  modelo: string
  tokens: number
  duracionMs: number
  jsonCompleto: object
}

// ─── Febrero ────────────────────────────────────────────────────────────────
const filasFebreros: FilaConciliacion[] = [
  {
    id: 'feb-1',
    factura: 'INV-2026-0201',
    cliente: 'Northbound Distribution',
    fecha: '03-02-2026',
    monto: 2340,
    transaccionBanco: 'CHASE 0203 REF NB-810',
    estado: 'conciliado',
    confianza: 99,
    rfc: 'NDB-920315-AB1',
    descripcion: 'Suministro materiales industriales enero 2026',
    referencia: 'NB-810',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'feb',
  },
  {
    id: 'feb-2',
    factura: 'INV-2026-0207',
    cliente: 'Global Tech Partners',
    fecha: '07-02-2026',
    monto: 5800,
    transaccionBanco: 'BoA 0207 WIRE GTP',
    estado: 'conciliado',
    confianza: 97,
    rfc: 'GTP-010330-PQ4',
    descripcion: 'Licencias de software Q1 2026',
    referencia: 'GTP-FEB07',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'feb',
  },
  {
    id: 'feb-3',
    factura: 'INV-2026-0212',
    cliente: 'Salinas & Asociados',
    fecha: '12-02-2026',
    monto: 1120,
    transaccionBanco: null,
    estado: 'no_encontrado',
    confianza: 9,
    rfc: 'SAS-850715-RS6',
    descripcion: 'Honorarios asesoría contable febrero',
    referencia: null,
    cuentaContraparte: null,
    periodo: 'feb',
  },
  {
    id: 'feb-4',
    factura: 'INV-2026-0218',
    cliente: 'Grupo Exportador Norteño',
    fecha: '18-02-2026',
    monto: 9450,
    transaccionBanco: 'BBVA 0218 ACH GEN',
    estado: 'parcial',
    confianza: 79,
    rfc: 'GEN-930122-TU7',
    descripcion: 'Exportación aguacate lote GEN-22',
    referencia: 'GEN-0218',
    cuentaContraparte: 'BBVA Empresarial ••3301',
    periodo: 'feb',
  },
  {
    id: 'feb-5',
    factura: 'INV-2026-0222',
    cliente: 'Beta Services Inc',
    fecha: '22-02-2026',
    monto: 2210,
    transaccionBanco: 'BoA 0222 WIRE BSI',
    estado: 'conciliado',
    confianza: 96,
    rfc: 'BSI-030214-GH7',
    descripcion: 'Soporte técnico mensual febrero 2026',
    referencia: 'BSI-FEB22',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'feb',
  },
  {
    id: 'feb-6',
    factura: 'INV-2026-0226',
    cliente: 'MX Auto Parts LLC',
    fecha: '26-02-2026',
    monto: 3890,
    transaccionBanco: 'BoA 0226 ACH MXAP',
    estado: 'posible_duplicado',
    confianza: 63,
    rfc: 'MAP-881102-XY9',
    descripcion: 'Refacciones automotrices lote #41 — posible reenvío',
    referencia: 'MXAP-0226',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'feb',
  },
  {
    id: 'feb-7',
    factura: 'INV-2026-0228',
    cliente: 'Trinity Logistics',
    fecha: '28-02-2026',
    monto: 4100,
    transaccionBanco: 'CHASE 0228 ACH TL',
    estado: 'conciliado',
    confianza: 98,
    rfc: 'TLG-980530-IJ8',
    descripcion: 'Flete nacional zona occidente febrero',
    referencia: 'TL-FEB28',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'feb',
  },
  {
    id: 'feb-8',
    factura: 'INV-2026-0229',
    cliente: 'Lopez Industries',
    fecha: '28-02-2026',
    monto: 7200,
    transaccionBanco: null,
    estado: 'no_encontrado',
    confianza: 11,
    rfc: 'LIN-750620-CD3',
    descripcion: 'Consultoría operativa febrero 2026',
    referencia: null,
    cuentaContraparte: null,
    periodo: 'feb',
  },
  {
    id: 'feb-9',
    factura: 'INV-2026-0230',
    cliente: 'Riverstone Foods',
    fecha: '28-02-2026',
    monto: 870,
    transaccionBanco: 'CHASE 0228 REF RSF-FEB',
    estado: 'parcial',
    confianza: 71,
    rfc: 'RSF-860912-MN2',
    descripcion: 'Alimentos distribución zona norte febrero',
    referencia: 'RSF-0228',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'feb',
  },
  {
    id: 'feb-10',
    factura: 'INV-2026-0231',
    cliente: 'Pacific Goods Co',
    fecha: '27-02-2026',
    monto: 1560,
    transaccionBanco: 'BBVA 0227 WIRE PGC',
    estado: 'conciliado',
    confianza: 93,
    rfc: 'PGC-110428-KL0',
    descripcion: 'Importación mercancía lote PG-77',
    referencia: 'PGC-FEB27',
    cuentaContraparte: 'BBVA Empresarial ••3301',
    periodo: 'feb',
  },
]

// ─── Marzo ──────────────────────────────────────────────────────────────────
const filasMarzos: FilaConciliacion[] = [
  {
    id: 'mar-1',
    factura: 'INV-2026-0301',
    cliente: 'Northbound Distribution',
    fecha: '04-03-2026',
    monto: 3120,
    transaccionBanco: 'CHASE 0304 REF NB-870',
    estado: 'conciliado',
    confianza: 100,
    rfc: 'NDB-920315-AB1',
    descripcion: 'Suministro materiales industriales febrero 2026',
    referencia: 'NB-870',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'mar',
  },
  {
    id: 'mar-2',
    factura: 'INV-2026-0308',
    cliente: 'Constructora Olmedo SA',
    fecha: '08-03-2026',
    monto: 12400,
    transaccionBanco: 'BBVA 0308 WIRE COL',
    estado: 'conciliado',
    confianza: 95,
    rfc: 'COL-001125-VW2',
    descripcion: 'Suministro acero estructural lote COL-08',
    referencia: 'COL-MAR08',
    cuentaContraparte: 'BBVA Empresarial ••3301',
    periodo: 'mar',
  },
  {
    id: 'mar-3',
    factura: 'INV-2026-0312',
    cliente: 'MX Auto Parts LLC',
    fecha: '12-03-2026',
    monto: 4250,
    transaccionBanco: 'BoA 0312 ACH MXAP',
    estado: 'parcial',
    confianza: 80,
    rfc: 'MAP-881102-XY9',
    descripcion: 'Refacciones automotrices lote #42',
    referencia: 'MXAP-0312',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'mar',
  },
  {
    id: 'mar-4',
    factura: 'INV-2026-0315',
    cliente: 'Salinas & Asociados',
    fecha: '15-03-2026',
    monto: 1120,
    transaccionBanco: 'BBVA 0315 ACH SAS',
    estado: 'conciliado',
    confianza: 91,
    rfc: 'SAS-850715-RS6',
    descripcion: 'Honorarios asesoría contable marzo',
    referencia: 'SAS-MAR15',
    cuentaContraparte: 'BBVA Empresarial ••3301',
    periodo: 'mar',
  },
  {
    id: 'mar-5',
    factura: 'INV-2026-0318',
    cliente: 'Southern Commercial',
    fecha: '18-03-2026',
    monto: 560,
    transaccionBanco: 'CHASE 0318 REF SC-098',
    estado: 'posible_duplicado',
    confianza: 65,
    rfc: 'SCO-910807-EF5',
    descripcion: 'Papelería y consumibles — posible duplicado SC-097',
    referencia: 'SC-098',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'mar',
  },
  {
    id: 'mar-6',
    factura: 'INV-2026-0322',
    cliente: 'Beta Services Inc',
    fecha: '22-03-2026',
    monto: 2210,
    transaccionBanco: 'BoA 0322 WIRE BSI',
    estado: 'conciliado',
    confianza: 97,
    rfc: 'BSI-030214-GH7',
    descripcion: 'Soporte técnico mensual marzo 2026',
    referencia: 'BSI-MAR22',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'mar',
  },
  {
    id: 'mar-7',
    factura: 'INV-2026-0325',
    cliente: 'Lopez Industries',
    fecha: '25-03-2026',
    monto: 6750,
    transaccionBanco: null,
    estado: 'no_encontrado',
    confianza: 10,
    rfc: 'LIN-750620-CD3',
    descripcion: 'Consultoría operativa marzo 2026',
    referencia: null,
    cuentaContraparte: null,
    periodo: 'mar',
  },
  {
    id: 'mar-8',
    factura: 'INV-2026-0328',
    cliente: 'Trinity Logistics',
    fecha: '28-03-2026',
    monto: 5340,
    transaccionBanco: 'CHASE 0328 ACH TL',
    estado: 'conciliado',
    confianza: 99,
    rfc: 'TLG-980530-IJ8',
    descripcion: 'Flete internacional puerta a puerta marzo',
    referencia: 'TL-MAR28',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'mar',
  },
  {
    id: 'mar-9',
    factura: 'INV-2026-0330',
    cliente: 'Global Tech Partners',
    fecha: '30-03-2026',
    monto: 3200,
    transaccionBanco: 'BoA 0330 WIRE GTP',
    estado: 'conciliado',
    confianza: 94,
    rfc: 'GTP-010330-PQ4',
    descripcion: 'Renovación soporte premium Q2',
    referencia: 'GTP-MAR30',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'mar',
  },
  {
    id: 'mar-10',
    factura: 'INV-2026-0331',
    cliente: 'Grupo Exportador Norteño',
    fecha: '31-03-2026',
    monto: 8800,
    transaccionBanco: 'BBVA 0331 ACH GEN',
    estado: 'parcial',
    confianza: 76,
    rfc: 'GEN-930122-TU7',
    descripcion: 'Exportación jitomate lote GEN-31 — diferencia $320',
    referencia: 'GEN-0331',
    cuentaContraparte: 'BBVA Empresarial ••3301',
    periodo: 'mar',
  },
]

// ─── Abril ──────────────────────────────────────────────────────────────────
const filasAbriles: FilaConciliacion[] = [
  {
    id: 'abr-1',
    factura: 'INV-2026-0418',
    cliente: 'Northbound Distribution',
    fecha: '12-04-2026',
    monto: 1470,
    transaccionBanco: 'CHASE 0418 REF NB-998',
    estado: 'conciliado',
    confianza: 98,
    rfc: 'NDB-920315-AB1',
    descripcion: 'Suministro de materiales industriales Q1',
    referencia: 'NB-998',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'abr',
  },
  {
    id: 'abr-2',
    factura: 'INV-2026-0421',
    cliente: 'MX Auto Parts LLC',
    fecha: '14-04-2026',
    monto: 3540,
    transaccionBanco: 'BoA 0414 ACH MXAP',
    estado: 'parcial',
    confianza: 82,
    rfc: 'MAP-881102-XY9',
    descripcion: 'Refacciones automotrices lote #44',
    referencia: 'MXAP-0414',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'abr',
  },
  {
    id: 'abr-3',
    factura: 'INV-2026-0425',
    cliente: 'Lopez Industries',
    fecha: '18-04-2026',
    monto: 6750,
    transaccionBanco: null,
    estado: 'no_encontrado',
    confianza: 12,
    rfc: 'LIN-750620-CD3',
    descripcion: 'Consultoría operativa abril 2026',
    referencia: null,
    cuentaContraparte: null,
    periodo: 'abr',
  },
  {
    id: 'abr-4',
    factura: 'INV-2026-0432',
    cliente: 'Southern Commercial',
    fecha: '19-04-2026',
    monto: 495,
    transaccionBanco: 'CHASE 0419 REF SC-104',
    estado: 'posible_duplicado',
    confianza: 67,
    rfc: 'SCO-910807-EF5',
    descripcion: 'Papelería y artículos de oficina',
    referencia: 'SC-104',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'abr',
  },
  {
    id: 'abr-5',
    factura: 'INV-2026-0440',
    cliente: 'Beta Services Inc',
    fecha: '22-04-2026',
    monto: 2210,
    transaccionBanco: 'BoA 0422 WIRE BSI',
    estado: 'conciliado',
    confianza: 95,
    rfc: 'BSI-030214-GH7',
    descripcion: 'Servicios de soporte técnico mensual',
    referencia: 'BSI-APR22',
    cuentaContraparte: 'BoA Checking ••0918',
    periodo: 'abr',
  },
  {
    id: 'abr-6',
    factura: 'INV-2026-0445',
    cliente: 'Trinity Logistics',
    fecha: '23-04-2026',
    monto: 4820,
    transaccionBanco: 'CHASE 0423 ACH TL',
    estado: 'conciliado',
    confianza: 99,
    rfc: 'TLG-980530-IJ8',
    descripcion: 'Flete nacional zona centro-norte',
    referencia: 'TL-APR23',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'abr',
  },
  {
    id: 'abr-7',
    factura: 'INV-2026-0451',
    cliente: 'Pacific Goods Co',
    fecha: '24-04-2026',
    monto: 1180,
    transaccionBanco: null,
    estado: 'no_encontrado',
    confianza: 8,
    rfc: 'PGC-110428-KL0',
    descripcion: 'Importación mercancía lote PG-88',
    referencia: null,
    cuentaContraparte: null,
    periodo: 'abr',
  },
  {
    id: 'abr-8',
    factura: 'INV-2026-0458',
    cliente: 'Riverstone Foods',
    fecha: '24-04-2026',
    monto: 930,
    transaccionBanco: 'CHASE 0424 REF RSF',
    estado: 'parcial',
    confianza: 74,
    rfc: 'RSF-860912-MN2',
    descripcion: 'Alimentos y bebidas distribución CDMX',
    referencia: 'RSF-0424',
    cuentaContraparte: 'Chase Business ••4521',
    periodo: 'abr',
  },
]

export const filasReconciliacion: FilaConciliacion[] = [
  ...filasFebreros,
  ...filasMarzos,
  ...filasAbriles,
]

// ─── Gráfico de salud — 90 días (Feb + Mar + Abr) ───────────────────────────
const _seed = (base: number, spread: number, i: number) =>
  Math.min(100, Math.max(0, Math.round(base + Math.sin(i * 0.8) * spread + (i % 3) * 0.5)))

// Total invoices per month (used to compute counts from percentages)
const TOTAL_POR_MES = { feb: 145, mar: 162, abr: 98 }

export const datosGraficaSalud = [
  // Febrero (28 días, muestra días clave)
  ...Array.from({ length: 10 }, (_, i) => {
    const dia = Math.round(3 + i * 2.5)
    const conciliado = _seed(82, 5, i)
    const pendiente = 100 - conciliado
    const total = TOTAL_POR_MES.feb
    return {
      dia: `${dia} Feb`,
      conciliado,
      pendiente,
      totalConciliado: Math.round((conciliado / 100) * total),
      totalPendiente: Math.round((pendiente / 100) * total),
    }
  }),
  // Marzo (31 días, muestra días clave)
  ...Array.from({ length: 11 }, (_, i) => {
    const dia = Math.round(1 + i * 2.8)
    const conciliado = _seed(86, 5, i + 10)
    const pendiente = 100 - conciliado
    const total = TOTAL_POR_MES.mar
    return {
      dia: `${dia} Mar`,
      conciliado,
      pendiente,
      totalConciliado: Math.round((conciliado / 100) * total),
      totalPendiente: Math.round((pendiente / 100) * total),
    }
  }),
  // Abril (30 días, muestra días clave)
  ...Array.from({ length: 10 }, (_, i) => {
    const dia = Math.round(1 + i * 2.7)
    const conciliado = _seed(90, 4, i + 21)
    const pendiente = 100 - conciliado
    const total = TOTAL_POR_MES.abr
    return {
      dia: `${dia} Abr`,
      conciliado,
      pendiente,
      totalConciliado: Math.round((conciliado / 100) * total),
      totalPendiente: Math.round((pendiente / 100) * total),
    }
  }),
]

// ─── Donut por período ───────────────────────────────────────────────────────
export const datosDonutPorPeriodo: Record<Periodo, typeof datosDonut> = {
  feb: [
    { name: 'Conciliado', value: 60, color: '#10b981' },
    { name: 'Parcial', value: 20, color: '#f59e0b' },
    { name: 'No encontrado', value: 10, color: '#ef4444' },
    { name: 'Posible duplicado', value: 10, color: '#8b5cf6' },
  ],
  mar: [
    { name: 'Conciliado', value: 70, color: '#10b981' },
    { name: 'Parcial', value: 20, color: '#f59e0b' },
    { name: 'No encontrado', value: 10, color: '#ef4444' },
    { name: 'Posible duplicado', value: 0, color: '#8b5cf6' },
  ],
  abr: [
    { name: 'Conciliado', value: 38, color: '#10b981' },
    { name: 'Parcial', value: 25, color: '#f59e0b' },
    { name: 'No encontrado', value: 25, color: '#ef4444' },
    { name: 'Posible duplicado', value: 12, color: '#8b5cf6' },
  ],
}

// ─── Donut (período activo: abril) ──────────────────────────────────────────
export const datosDonut = datosDonutPorPeriodo.abr

export const logsAuditoria: LogAuditoria[] = [
  // ── Febrero ──────────────────────────────────────────────────────────────
  {
    id: 'log-feb-001',
    timestamp: '2026-02-28 08:10:14',
    accion: 'BuscarCandidatos',
    entrada: 'factura_id: INV-2026-0201, monto: 2340, fecha: 2026-02-03',
    salida: '2 candidatos encontrados, score máx: 0.99',
    modelo: 'gpt-4o-mini',
    tokens: 388,
    duracionMs: 710,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0201', monto: 2340, fecha: '2026-02-03' },
      response: { candidatos: 2, mejor_score: 0.99, match_id: 'CHASE-0203-NB810' },
    },
  },
  {
    id: 'log-feb-002',
    timestamp: '2026-02-28 08:10:18',
    accion: 'ValidarReglas',
    entrada: 'factura_id: INV-2026-0201, reglas: [montos, fechas, rfc]',
    salida: 'todas las reglas aprobadas, clasificación: conciliado',
    modelo: 'gpt-4o',
    tokens: 498,
    duracionMs: 1020,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0201', reglas: ['montos', 'fechas', 'rfc'] },
      response: { aprobado: true, clasificacion: 'conciliado', confianza: 0.99 },
    },
  },
  {
    id: 'log-feb-003',
    timestamp: '2026-02-28 08:11:05',
    accion: 'DetectarDuplicados',
    entrada: 'factura_id: INV-2026-0226, referencia: MXAP-0226',
    salida: 'posible duplicado detectado con INV-2026-0222, similitud: 0.91',
    modelo: 'gpt-4o-mini',
    tokens: 441,
    duracionMs: 870,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0226', referencia: 'MXAP-0226' },
      response: { duplicado_probable: true, factura_original: 'INV-2026-0222', similitud: 0.91 },
    },
  },
  {
    id: 'log-feb-004',
    timestamp: '2026-02-28 08:12:30',
    accion: 'GenerarInsights',
    entrada: 'periodo: feb_2026, total_facturas: 1145',
    salida: '4 insights generados, ahorro estimado: $1,290 USD',
    modelo: 'gpt-4o',
    tokens: 1620,
    duracionMs: 2710,
    jsonCompleto: {
      request: { periodo: 'feb_2026', total_facturas: 1145 },
      response: { insights: 4, ahorro_mensual: 1290, horas_ahorradas: 6 },
    },
  },
  // ── Marzo ─────────────────────────────────────────────────────────────────
  {
    id: 'log-mar-001',
    timestamp: '2026-03-31 09:05:22',
    accion: 'BuscarCandidatos',
    entrada: 'factura_id: INV-2026-0301, monto: 3120, fecha: 2026-03-04',
    salida: '3 candidatos encontrados, score máx: 1.00',
    modelo: 'gpt-4o-mini',
    tokens: 402,
    duracionMs: 740,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0301', monto: 3120, fecha: '2026-03-04' },
      response: { candidatos: 3, mejor_score: 1.0, match_id: 'CHASE-0304-NB870' },
    },
  },
  {
    id: 'log-mar-002',
    timestamp: '2026-03-31 09:05:27',
    accion: 'CalcularScore',
    entrada: 'factura_id: INV-2026-0301, candidato: CHASE-0304-NB870',
    salida: 'score: 1.00, razones: [monto_exacto, fecha_exacta, rfc_en_referencia]',
    modelo: 'gpt-4o-mini',
    tokens: 311,
    duracionMs: 598,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0301', candidato: 'CHASE-0304-NB870' },
      response: { score: 1.0, razones: ['monto_exacto', 'fecha_exacta', 'rfc_en_referencia'] },
    },
  },
  {
    id: 'log-mar-003',
    timestamp: '2026-03-31 09:06:14',
    accion: 'ClasificarEstado',
    entrada: 'factura_id: INV-2026-0331, score: 0.76',
    salida: 'clasificación: parcial — diferencia de $320 en monto',
    modelo: 'gpt-4o',
    tokens: 588,
    duracionMs: 1240,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0331', score: 0.76 },
      response: { clasificacion: 'parcial', razon: 'diferencia_monto_320', accion_sugerida: 'nota_credito' },
    },
  },
  {
    id: 'log-mar-004',
    timestamp: '2026-03-31 09:07:50',
    accion: 'GenerarInsights',
    entrada: 'periodo: mar_2026, total_facturas: 1298',
    salida: '6 insights generados, ahorro estimado: $1,650 USD',
    modelo: 'gpt-4o',
    tokens: 1780,
    duracionMs: 2890,
    jsonCompleto: {
      request: { periodo: 'mar_2026', total_facturas: 1298 },
      response: { insights: 6, ahorro_mensual: 1650, horas_ahorradas: 7.5 },
    },
  },
  // ── Abril ─────────────────────────────────────────────────────────────────
  {
    id: 'log-001',
    timestamp: '2026-04-25 09:14:32',
    accion: 'BuscarCandidatos',
    entrada: 'factura_id: INV-2026-0418, monto: 1470, fecha: 2026-04-12',
    salida: '3 candidatos encontrados, score máx: 0.98',
    modelo: 'gpt-4o-mini',
    tokens: 412,
    duracionMs: 834,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0418', monto: 1470, fecha: '2026-04-12' },
      response: { candidatos: 3, mejor_score: 0.98, match_id: 'CHASE-0418-NB998' },
    },
  },
  {
    id: 'log-002',
    timestamp: '2026-04-25 09:14:35',
    accion: 'CalcularScore',
    entrada: 'factura_id: INV-2026-0418, candidato: CHASE-0418-NB998',
    salida: 'score: 0.98, razones: [monto_exacto, fecha_±2d, rfc_en_referencia]',
    modelo: 'gpt-4o-mini',
    tokens: 287,
    duracionMs: 621,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0418', candidato: 'CHASE-0418-NB998' },
      response: { score: 0.98, razones: ['monto_exacto', 'fecha_±2d', 'rfc_en_referencia'] },
    },
  },
  {
    id: 'log-003',
    timestamp: '2026-04-25 09:14:37',
    accion: 'ValidarReglas',
    entrada: 'factura_id: INV-2026-0418, reglas: [montos, fechas, rfc]',
    salida: 'todas las reglas aprobadas, clasificación: conciliado',
    modelo: 'gpt-4o',
    tokens: 532,
    duracionMs: 1102,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0418', reglas: ['montos', 'fechas', 'rfc'] },
      response: { aprobado: true, clasificacion: 'conciliado', confianza: 0.98 },
    },
  },
  {
    id: 'log-004',
    timestamp: '2026-04-25 09:15:01',
    accion: 'BuscarCandidatos',
    entrada: 'factura_id: INV-2026-0421, monto: 3540, fecha: 2026-04-14',
    salida: '2 candidatos encontrados, score máx: 0.82',
    modelo: 'gpt-4o-mini',
    tokens: 398,
    duracionMs: 790,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0421', monto: 3540, fecha: '2026-04-14' },
      response: { candidatos: 2, mejor_score: 0.82, match_id: 'BOA-0414-MXAP' },
    },
  },
  {
    id: 'log-005',
    timestamp: '2026-04-25 09:15:04',
    accion: 'ClasificarEstado',
    entrada: 'factura_id: INV-2026-0421, score: 0.82',
    salida: 'clasificación: parcial — monto coincide, referencia ambigua',
    modelo: 'gpt-4o',
    tokens: 619,
    duracionMs: 1340,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0421', score: 0.82 },
      response: { clasificacion: 'parcial', razon: 'referencia_ambigua', accion_sugerida: 'revisar_manualmente' },
    },
  },
  {
    id: 'log-006',
    timestamp: '2026-04-25 09:15:22',
    accion: 'BuscarCandidatos',
    entrada: 'factura_id: INV-2026-0425, monto: 6750, fecha: 2026-04-18',
    salida: 'sin candidatos encontrados, score máx: 0.12',
    modelo: 'gpt-4o-mini',
    tokens: 341,
    duracionMs: 701,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0425', monto: 6750, fecha: '2026-04-18' },
      response: { candidatos: 0, mejor_score: 0.12, accion_sugerida: 'flag_para_revision' },
    },
  },
  {
    id: 'log-007',
    timestamp: '2026-04-25 09:15:45',
    accion: 'GenerarInsights',
    entrada: 'periodo: abril_2026, total_facturas: 1362',
    salida: '5 insights generados, ahorro estimado: $1,840 USD',
    modelo: 'gpt-4o',
    tokens: 1842,
    duracionMs: 2980,
    jsonCompleto: {
      request: { periodo: 'abril_2026', total_facturas: 1362 },
      response: { insights: 5, ahorro_mensual: 1840, horas_ahorradas: 8 },
    },
  },
  {
    id: 'log-008',
    timestamp: '2026-04-25 09:16:10',
    accion: 'DetectarDuplicados',
    entrada: 'factura_id: INV-2026-0432, referencia: SC-104',
    salida: 'posible duplicado detectado con transacción CHASE-0417-SC104',
    modelo: 'gpt-4o-mini',
    tokens: 467,
    duracionMs: 912,
    jsonCompleto: {
      request: { factura_id: 'INV-2026-0432', referencia: 'SC-104' },
      response: { duplicado_probable: true, transaccion_original: 'CHASE-0417-SC104', similitud: 0.93 },
    },
  },
]
