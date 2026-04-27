'use client'

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  CheckCircle,
  XCircle,
  MessageSquare,
  Flag,
  FileText,
  Building2,
  Search,
  Calculator,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { type FilaConciliacion } from '@/lib/mock-data'
import { toast } from 'sonner'
import { useI18n } from '@/lib/i18n'

interface DetalleMatchProps {
  fila: FilaConciliacion | null
  open: boolean
  onClose: () => void
}

export function DetalleMatch({ fila, open, onClose }: DetalleMatchProps) {
  const { t } = useI18n()

  const pasoAgente = [
    { icono: Search, label: t('detail.step.search'), desc: t('detail.step.searchDesc') },
    { icono: Calculator, label: t('detail.step.score'), desc: t('detail.step.scoreDesc') },
    { icono: ShieldCheck, label: t('detail.step.validate'), desc: t('detail.step.validateDesc') },
    { icono: Tag, label: t('detail.step.classify'), desc: t('detail.step.classifyDesc') },
  ]

  const chipEvidencia = [
    { label: t('detail.evidence.exactAmount'), peso: '35%' },
    { label: t('detail.evidence.dateRange'), peso: '25%' },
    { label: t('detail.evidence.rfc'), peso: '25%' },
    { label: t('detail.evidence.similarity'), peso: '15%' },
  ]

  if (!fila) return null

  const handleAprobar = () => {
    toast.success(`${t('detail.reconciliation')} ${fila.factura} ${t('detail.approved')}`)
    onClose()
  }
  const handleRechazar = () => {
    toast.error(`${t('detail.reconciliation')} ${fila.factura} ${t('detail.rejected')}`)
    onClose()
  }
  const handleAuditoria = () => {
    toast.info(`${fila.factura} ${t('detail.flagged')}`)
    onClose()
  }
  const handleClarificacion = () => {
    toast.info(t('detail.clarifyMsg'))
    onClose()
  }

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto p-0">
        <SheetHeader className="px-6 py-4 border-b border-border">
          <SheetTitle className="text-base">
            {t('detail.title')} {fila.factura}
          </SheetTitle>
          <p className="text-sm text-muted-foreground">{fila.cliente}</p>
        </SheetHeader>

        <div className="px-6 py-4 space-y-6">
          {/* Two columns: Invoice + Bank */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Invoice column */}
            <div className="rounded-lg border border-border p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <FileText className="h-4 w-4 text-blue-500" />
                {t('detail.invoice')}
              </div>
              <Separator />
              <dl className="space-y-2 text-sm">
                <div>
                  <dt className="text-xs text-muted-foreground">{t('detail.number')}</dt>
                  <dd className="font-medium">{fila.factura}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">{t('detail.client')}</dt>
                  <dd className="font-medium">{fila.cliente}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">{t('detail.rfc')}</dt>
                  <dd className="font-medium font-mono text-xs">{fila.rfc}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">{t('detail.issueDate')}</dt>
                  <dd className="font-medium">{fila.fecha} 2026</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">{t('detail.amount')}</dt>
                  <dd className="font-bold text-base text-foreground">
                    ${fila.monto.toLocaleString('es-MX')} USD
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-muted-foreground">{t('detail.description')}</dt>
                  <dd className="text-xs text-muted-foreground leading-relaxed">{fila.descripcion}</dd>
                </div>
                <div className="flex gap-2 pt-1">
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                    <FileText className="h-3 w-3" /> PDF
                  </Button>
                  <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                    XML
                  </Button>
                </div>
              </dl>
            </div>

            {/* Bank column */}
            <div className="rounded-lg border border-border p-4 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Building2 className="h-4 w-4 text-emerald-500" />
                {t('detail.bankTx')}
              </div>
              <Separator />
              {fila.transaccionBanco ? (
                <dl className="space-y-2 text-sm">
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('detail.desc')}</dt>
                    <dd className="font-medium font-mono text-xs">{fila.transaccionBanco}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('detail.date')}</dt>
                    <dd className="font-medium">{fila.fecha} 2026</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('detail.amount')}</dt>
                    <dd className="font-bold text-base text-foreground">
                      ${fila.monto.toLocaleString('es-MX')} USD
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('detail.reference')}</dt>
                    <dd className="font-medium font-mono text-xs">{fila.referencia ?? '—'}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">{t('detail.counterparty')}</dt>
                    <dd className="font-medium text-xs">{fila.cuentaContraparte ?? '—'}</dd>
                  </div>
                </dl>
              ) : (
                <div className="flex flex-col items-center justify-center h-32 text-muted-foreground text-sm gap-2">
                  <Building2 className="h-8 w-8 opacity-30" />
                  <p>{t('detail.noBank')}</p>
                </div>
              )}
            </div>
          </div>

          {/* Evidence chips */}
          <div>
            <h3 className="text-sm font-semibold mb-3">{t('detail.matchReasons')}</h3>
            <div className="flex flex-wrap gap-2">
              {chipEvidencia.map((chip) => (
                <div
                  key={chip.label}
                  className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-800 px-3 py-1"
                >
                  <span className="text-xs text-emerald-700 dark:text-emerald-300 font-medium">{chip.label}</span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">{chip.peso}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Agent timeline */}
          <div>
            <h3 className="text-sm font-semibold mb-3">{t('detail.agentSteps')}</h3>
            <div className="flex flex-col gap-0">
              {pasoAgente.map((paso, idx) => {
                const Icono = paso.icono
                const isLast = idx === pasoAgente.length - 1
                return (
                  <div key={paso.label} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="flex items-center justify-center h-7 w-7 rounded-full bg-primary/10 border border-primary/20 shrink-0">
                        <Icono className="h-3.5 w-3.5 text-primary" />
                      </div>
                      {!isLast && <div className="w-px flex-1 bg-border my-1" />}
                    </div>
                    <div className="pb-4">
                      <p className="text-sm font-medium leading-tight">{paso.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{paso.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Confidence */}
          <div className="rounded-lg bg-muted/50 p-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{t('detail.agentConfidence')}</span>
            <Badge
              className={`${
                fila.confianza >= 90
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                  : fila.confianza >= 70
                    ? 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
              } text-sm font-bold`}
            >
              {fila.confianza}%
            </Badge>
          </div>

          {/* Action buttons */}
          <Separator />
          <div className="flex flex-wrap gap-2 pb-4">
            <Button onClick={handleAprobar} className="gap-1.5 flex-1 sm:flex-none">
              <CheckCircle className="h-4 w-4" />
              {t('detail.approve')}
            </Button>
            <Button variant="outline" onClick={handleRechazar} className="gap-1.5 flex-1 sm:flex-none text-red-600 border-red-200 hover:bg-red-50 dark:hover:bg-red-950/30">
              <XCircle className="h-4 w-4" />
              {t('detail.reject')}
            </Button>
            <Button variant="outline" onClick={handleClarificacion} className="gap-1.5 flex-1 sm:flex-none">
              <MessageSquare className="h-4 w-4" />
              <span className="hidden sm:inline">{t('detail.clarify')}</span>
              <span className="sm:hidden">{t('detail.clarifyShort')}</span>
            </Button>
            <Button variant="outline" onClick={handleAuditoria} className="gap-1.5 flex-1 sm:flex-none">
              <Flag className="h-4 w-4" />
              {t('detail.audit')}
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
