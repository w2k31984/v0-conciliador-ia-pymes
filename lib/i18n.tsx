'use client'

import React, { createContext, useContext, useState } from 'react'

export type Lang = 'es' | 'en'

// ---------------------------------------------------------------------------
// Translation dictionary
// ---------------------------------------------------------------------------
const translations = {
  // ── Topbar ──────────────────────────────────────────────────────────────
  'topbar.openMenu': { es: 'Abrir menú', en: 'Open menu' },
  'topbar.search': { es: 'Buscar facturas, clientes…', en: 'Search invoices, clients…' },
  'topbar.searchShort': { es: 'Buscar…', en: 'Search…' },
  'topbar.themeLight': { es: 'Claro', en: 'Light' },
  'topbar.themeDark': { es: 'Oscuro', en: 'Dark' },
  'topbar.themeToggle': { es: 'Cambiar tema', en: 'Toggle theme' },
  'topbar.reconcileNow': { es: 'Conciliar ahora', en: 'Reconcile now' },
  'topbar.processing': { es: 'Procesando…', en: 'Processing…' },
  'topbar.agentLoading': { es: 'Agente ejecutándose… analizando 1,362 transacciones', en: 'Agent running… analyzing 1,362 transactions' },
  'topbar.agentSuccess': { es: '¡Conciliación completada! 1,248 facturas procesadas.', en: 'Reconciliation complete! 1,248 invoices processed.' },
  'topbar.agentError': { es: 'Error al ejecutar el agente', en: 'Error running the agent' },
  'topbar.periodoEste': { es: 'Este mes', en: 'This month' },
  'topbar.periodoAnterior': { es: 'Mes anterior', en: 'Last month' },
  'topbar.periodoTrimestre': { es: 'Trimestre', en: 'Quarter' },
  'topbar.periodoPersonalizado': { es: 'Personalizado', en: 'Custom' },
  'topbar.allAccounts': { es: 'Todas las cuentas', en: 'All accounts' },

  // ── Language toggle ──────────────────────────────────────────────────────
  'lang.toggle': { es: 'EN', en: 'ES' },
  'lang.label': { es: 'Idioma', en: 'Language' },

  // ── Sidebar ──────────────────────────────────────────────────────────────
  'nav.dashboard': { es: 'Dashboard', en: 'Dashboard' },
  'nav.conciliaciones': { es: 'Conciliaciones', en: 'Reconciliations' },
  'nav.facturas': { es: 'Facturas', en: 'Invoices' },
  'nav.banco': { es: 'Banco', en: 'Bank' },
  'nav.reglas': { es: 'Reglas', en: 'Rules' },
  'nav.integraciones': { es: 'Integraciones', en: 'Integrations' },
  'nav.auditoria': { es: 'Auditoría', en: 'Audit' },
  'nav.configuracion': { es: 'Configuración', en: 'Settings' },

  // ── Dashboard page ───────────────────────────────────────────────────────
  'dash.title': { es: 'Conciliación Abril 2026', en: 'April 2026 Reconciliation' },
  'dash.subtitle': { es: 'Última ejecución: hace 12 minutos · 1,362 transacciones analizadas', en: 'Last run: 12 minutes ago · 1,362 transactions analyzed' },
  'dash.uploadFiles': { es: 'Subir archivos', en: 'Upload files' },
  'dash.runAgent': { es: 'Ejecutar agente', en: 'Run agent' },

  // ── KPI Cards ────────────────────────────────────────────────────────────
  'kpi.reconciled': { es: 'Facturas conciliadas', en: 'Reconciled invoices' },
  'kpi.reconciledDelta': { es: '+8.2% vs. mes anterior', en: '+8.2% vs. last month' },
  'kpi.pending': { es: 'Pendientes de revisión', en: 'Pending review' },
  'kpi.pendingDelta': { es: '-12 vs. ayer', en: '-12 vs. yesterday' },
  'kpi.partial': { es: 'Pagos parciales', en: 'Partial payments' },
  'kpi.partialDelta': { es: 'Requieren confirmación', en: 'Require confirmation' },
  'kpi.recoverable': { es: 'USD recuperable', en: 'USD recoverable' },
  'kpi.recoverableDelta': { es: 'Saldo cobrable vencido', en: 'Overdue receivable balance' },

  // ── Grafica Salud ────────────────────────────────────────────────────────
  'chart.health.title': { es: 'Salud de Conciliación', en: 'Reconciliation Health' },
  'chart.health.subtitle': { es: 'Últimos 90 días (Feb – Abr) · porcentaje del total', en: 'Last 90 days (Feb – Apr) · percentage of total' },
  'chart.health.reconciled': { es: 'Conciliado', en: 'Reconciled' },
  'chart.health.pending': { es: 'Pendiente', en: 'Pending' },

  // ── Grafica Donut ────────────────────────────────────────────────────────
  'chart.donut.title': { es: 'Distribución por Estado', en: 'Distribution by Status' },
  'chart.donut.subtitle': { es: 'Abril 2026', en: 'April 2026' },

  // ── Tabla Conciliacion ───────────────────────────────────────────────────
  'table.title': { es: 'Resultados de Conciliación Recientes', en: 'Recent Reconciliation Results' },
  'table.viewAll': { es: 'Ver todos', en: 'View all' },
  'table.viewLess': { es: 'Ver menos', en: 'View less' },
  'table.invoice': { es: 'Factura', en: 'Invoice' },
  'table.client': { es: 'Cliente', en: 'Client' },
  'table.date': { es: 'Fecha', en: 'Date' },
  'table.amount': { es: 'Monto', en: 'Amount' },
  'table.bankTx': { es: 'Transacción banco', en: 'Bank transaction' },
  'table.status': { es: 'Estado', en: 'Status' },
  'table.confidence': { es: 'Confianza', en: 'Confidence' },
  'table.actions': { es: 'Acciones', en: 'Actions' },
  'table.openDetail': { es: 'Abrir detalle', en: 'Open detail' },
  'table.noResults': { es: 'Sin resultados para', en: 'No results for' },
  'table.clearSearch': { es: 'Limpiar búsqueda', en: 'Clear search' },
  'table.results': { es: 'resultados', en: 'results' },
  'table.showing': { es: 'Mostrando', en: 'Showing' },
  'table.of': { es: 'de', en: 'of' },
  'status.reconciled': { es: 'Conciliado', en: 'Reconciled' },
  'status.partial': { es: 'Parcial', en: 'Partial' },
  'status.notFound': { es: 'No encontrado', en: 'Not found' },
  'status.duplicate': { es: 'Posible duplicado', en: 'Possible duplicate' },

  // ── Insights Agente ──────────────────────────────────────────────────────
  'insights.title': { es: 'Insights del Agente', en: 'Agent Insights' },
  'insights.1': { es: 'Enviar 12 recordatorios a clientes con saldos vencidos (monto recuperable estimado $14,820)', en: 'Send 12 reminders to clients with overdue balances (estimated recoverable amount $14,820)' },
  'insights.1.action': { es: 'Aplicar', en: 'Apply' },
  'insights.2': { es: 'Revisar 7 transacciones sin referencia clara — posible nuevo cliente', en: 'Review 7 transactions without clear reference — possible new client' },
  'insights.2.action': { es: 'Ver detalle', en: 'View detail' },
  'insights.3': { es: 'Marcar 3 casos para auditoría: monto > $5,000 sin evidencia', en: 'Flag 3 cases for audit: amount > $5,000 without evidence' },
  'insights.3.action': { es: 'Marcar', en: 'Flag' },
  'insights.4': { es: 'Tiempo manual ahorrado esta semana: 8 horas', en: 'Manual time saved this week: 8 hours' },
  'insights.5': { es: 'Ahorro mensual estimado: $1,840 USD', en: 'Estimated monthly savings: $1,840 USD' },
  'insights.actionApplied': { es: 'Acción aplicada', en: 'Action applied' },

  // ── Detalle Match ────────────────────────────────────────────────────────
  'detail.title': { es: 'Detalle de Conciliación —', en: 'Reconciliation Detail —' },
  'detail.invoice': { es: 'Factura', en: 'Invoice' },
  'detail.bankTx': { es: 'Transacción bancaria', en: 'Bank transaction' },
  'detail.number': { es: 'Número', en: 'Number' },
  'detail.client': { es: 'Cliente', en: 'Client' },
  'detail.rfc': { es: 'RFC / EIN', en: 'RFC / EIN' },
  'detail.issueDate': { es: 'Fecha de emisión', en: 'Issue date' },
  'detail.amount': { es: 'Monto', en: 'Amount' },
  'detail.description': { es: 'Descripción', en: 'Description' },
  'detail.desc': { es: 'Descripción', en: 'Description' },
  'detail.date': { es: 'Fecha', en: 'Date' },
  'detail.reference': { es: 'Referencia', en: 'Reference' },
  'detail.counterparty': { es: 'Cuenta contraparte', en: 'Counterparty account' },
  'detail.noBank': { es: 'Sin transacción bancaria correspondiente', en: 'No corresponding bank transaction' },
  'detail.matchReasons': { es: 'Razones del match', en: 'Match reasons' },
  'detail.agentSteps': { es: 'Pasos del agente', en: 'Agent steps' },
  'detail.agentConfidence': { es: 'Confianza del agente', en: 'Agent confidence' },
  'detail.approve': { es: 'Aprobar', en: 'Approve' },
  'detail.reject': { es: 'Rechazar', en: 'Reject' },
  'detail.clarify': { es: 'Pedir aclaración', en: 'Request clarification' },
  'detail.clarifyShort': { es: 'Aclaración', en: 'Clarify' },
  'detail.audit': { es: 'Auditoría', en: 'Audit' },
  'detail.approved': { es: 'aprobada correctamente.', en: 'approved successfully.' },
  'detail.rejected': { es: 'rechazada.', en: 'rejected.' },
  'detail.flagged': { es: 'marcada para auditoría.', en: 'flagged for audit.' },
  'detail.clarifyMsg': { es: 'Solicitud de aclaración enviada al cliente.', en: 'Clarification request sent to client.' },
  'detail.reconciliation': { es: 'Conciliación de', en: 'Reconciliation of' },
  'detail.step.search': { es: 'Buscar candidatos', en: 'Search candidates' },
  'detail.step.searchDesc': { es: '3 candidatos encontrados', en: '3 candidates found' },
  'detail.step.score': { es: 'Calcular score', en: 'Calculate score' },
  'detail.step.scoreDesc': { es: 'Score: 0.98 de confianza', en: 'Score: 0.98 confidence' },
  'detail.step.validate': { es: 'Validar reglas', en: 'Validate rules' },
  'detail.step.validateDesc': { es: 'Todas las reglas aprobadas', en: 'All rules passed' },
  'detail.step.classify': { es: 'Clasificar', en: 'Classify' },
  'detail.step.classifyDesc': { es: 'Estado: Conciliado', en: 'Status: Reconciled' },
  'detail.evidence.exactAmount': { es: 'Monto exacto', en: 'Exact amount' },
  'detail.evidence.dateRange': { es: 'Fecha ±2 días', en: 'Date ±2 days' },
  'detail.evidence.rfc': { es: 'RFC en referencia', en: 'RFC in reference' },
  'detail.evidence.similarity': { es: 'Similitud descripción 0.91', en: 'Description similarity 0.91' },

  // ── Estado Vacio ─────────────────────────────────────────────────────────
  'empty.title': { es: 'Configuremos tu primera conciliación', en: "Let's set up your first reconciliation" },
  'empty.subtitle': { es: 'Sigue estos 3 pasos para conectar tus fuentes de datos y dejar que el agente haga el trabajo.', en: 'Follow these 3 steps to connect your data sources and let the agent do the work.' },
  'empty.step1.title': { es: 'Conectar banco', en: 'Connect bank' },
  'empty.step1.desc': { es: 'Vincula tu cuenta bancaria vía Plaid para importar movimientos automáticamente.', en: 'Link your bank account via Plaid to automatically import transactions.' },
  'empty.step2.title': { es: 'Conectar facturación', en: 'Connect invoicing' },
  'empty.step2.desc': { es: 'Integra tu software de facturación (QuickBooks, SAP, XML CFDI) para importar facturas.', en: 'Integrate your invoicing software (QuickBooks, SAP, XML CFDI) to import invoices.' },
  'empty.step3.title': { es: 'Ejecutar agente', en: 'Run agent' },
  'empty.step3.desc': { es: 'El agente analizará y conciliará tus facturas y movimientos bancarios automáticamente.', en: 'The agent will analyze and reconcile your invoices and bank transactions automatically.' },
  'empty.configure': { es: 'Configurar', en: 'Configure' },
  'empty.configuring': { es: 'Iniciando', en: 'Starting' },

  // ── Integraciones ────────────────────────────────────────────────────────
  'int.title': { es: 'Integraciones', en: 'Integrations' },
  'int.subtitle': { es: 'de {n} integraciones activas', en: 'of {n} integrations active' },
  'int.connected': { es: 'Conectado', en: 'Connected' },
  'int.notConnected': { es: 'No conectado', en: 'Not connected' },
  'int.sync': { es: 'Sincronizar', en: 'Sync' },
  'int.disconnect': { es: 'Desconectar', en: 'Disconnect' },
  'int.connect': { es: 'Conectar', en: 'Connect' },
  'int.syncing': { es: 'Sincronizando', en: 'Syncing' },
  'int.connectedMsg': { es: 'conectado correctamente', en: 'connected successfully' },
  'int.disconnectedMsg': { es: 'desconectado', en: 'disconnected' },
  'int.cat.all': { es: 'Todos', en: 'All' },
  'int.cat.accounting': { es: 'Contabilidad', en: 'Accounting' },
  'int.cat.banking': { es: 'Banca', en: 'Banking' },
  'int.cat.payments': { es: 'Pagos', en: 'Payments' },
  'int.cat.infra': { es: 'Infraestructura', en: 'Infrastructure' },
  'int.cat.productivity': { es: 'Productividad', en: 'Productivity' },
  'int.cat.erp': { es: 'ERP', en: 'ERP' },

  // ── AI Model Selector ────────────────────────────────────────────────────
  'model.title': { es: 'Modelo de IA', en: 'AI Model' },
  'model.subtitle': { es: 'Elige el modelo según tu membresía', en: 'Choose a model for your membership' },
  'model.membership': { es: 'Membresía', en: 'Membership' },
  'model.tokens': { es: 'Tokens disponibles', en: 'Available tokens' },
  'model.tokensUsed': { es: 'usados este mes', en: 'used this month' },
  'model.recommended': { es: 'Recomendado', en: 'Recommended' },
  'model.locked': { es: 'Requiere', en: 'Requires' },
  'model.speed': { es: 'Velocidad', en: 'Speed' },
  'model.quality': { es: 'Calidad', en: 'Quality' },
  'model.costPerK': { es: 'Costo / 1K tokens', en: 'Cost / 1K tokens' },
  'model.contextWindow': { es: 'Contexto', en: 'Context window' },
  'model.select': { es: 'Seleccionar', en: 'Select' },
  'model.selected': { es: 'Activo', en: 'Active' },
  'model.upgrade': { es: 'Actualizar plan', en: 'Upgrade plan' },
  'model.planPro': { es: 'Pro', en: 'Pro' },
  'model.planBasic': { es: 'Basic', en: 'Basic' },
  'model.planDemo': { es: 'Demo', en: 'Demo' },
  'model.tokenBar': { es: 'de', en: 'of' },
  'model.changeSuccess': { es: 'Modelo actualizado a', en: 'Model updated to' },

  // ── File Upload ──────────────────────────────────────────────────────────
  'upload.title': { es: 'Subir archivos', en: 'Upload files' },
  'upload.subtitle': { es: 'Facturas (XML, PDF) y estados de cuenta (CSV, XLSX, OFX)', en: 'Invoices (XML, PDF) and bank statements (CSV, XLSX, OFX)' },
  'upload.drag': { es: 'Arrastra archivos aquí o', en: 'Drag files here or' },
  'upload.browse': { es: 'selecciona desde tu equipo', en: 'browse from your device' },
  'upload.formats': { es: 'Formatos aceptados: XML, PDF, CSV, XLSX, OFX — máx. 20 MB por archivo', en: 'Accepted formats: XML, PDF, CSV, XLSX, OFX — max 20 MB per file' },
  'upload.uploading': { es: 'Procesando…', en: 'Processing…' },
  'upload.success': { es: 'archivo subido correctamente', en: 'file uploaded successfully' },
  'upload.successMulti': { es: 'archivos subidos correctamente', en: 'files uploaded successfully' },
  'upload.error': { es: 'Error al subir', en: 'Error uploading' },
  'upload.remove': { es: 'Eliminar', en: 'Remove' },
  'upload.cancel': { es: 'Cancelar', en: 'Cancel' },
  'upload.submit': { es: 'Procesar archivos', en: 'Process files' },
  'upload.empty': { es: 'No hay archivos seleccionados', en: 'No files selected' },
  'upload.typeInvoice': { es: 'Factura', en: 'Invoice' },
  'upload.typeBank': { es: 'Estado de cuenta', en: 'Bank statement' },
  'upload.typeOther': { es: 'Otro', en: 'Other' },
  'upload.tooBig': { es: 'El archivo supera 20 MB', en: 'File exceeds 20 MB' },
  'upload.invalidType': { es: 'Formato no permitido', en: 'Format not allowed' },

  // ── Auditoria ────────────────────────────────────────────────────────────
  'audit.title': { es: 'Auditoría del Agente', en: 'Agent Audit' },
  'audit.subtitle': { es: 'Trazabilidad completa de todas las acciones del agente IA', en: 'Full traceability of all AI agent actions' },
  'audit.totalLogs': { es: 'Total de logs', en: 'Total logs' },
  'audit.tokensUsed': { es: 'Tokens utilizados', en: 'Tokens used' },
  'audit.totalDuration': { es: 'Duración total', en: 'Total duration' },
  'audit.modelsUsed': { es: 'Modelos usados', en: 'Models used' },
  'audit.searchPlaceholder': { es: 'Buscar en logs…', en: 'Search logs…' },
  'audit.allActions': { es: 'Todas', en: 'All' },
  'audit.tableTitle': { es: 'Logs de ejecución', en: 'Execution logs' },
  'audit.timestamp': { es: 'Timestamp', en: 'Timestamp' },
  'audit.action': { es: 'Acción', en: 'Action' },
  'audit.input': { es: 'Entrada', en: 'Input' },
  'audit.output': { es: 'Salida', en: 'Output' },
  'audit.model': { es: 'Modelo', en: 'Model' },
  'audit.tokens': { es: 'Tokens', en: 'Tokens' },
  'audit.duration': { es: 'Duración', en: 'Duration' },
  'audit.jsonTitle': { es: 'JSON completo (request / response)', en: 'Full JSON (request / response)' },
  'audit.input.label': { es: 'Entrada', en: 'Input' },
  'audit.output.label': { es: 'Salida', en: 'Output' },
} as const

export type TranslationKey = keyof typeof translations

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------
interface I18nContextValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: TranslationKey) => string
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('es')

  const t = (key: TranslationKey): string => translations[key][lang]

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}
