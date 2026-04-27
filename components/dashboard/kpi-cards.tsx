'use client'

import { CheckCircle2, Clock, CircleDashed, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { useI18n } from '@/lib/i18n'

export function KpiCards() {
  const { t } = useI18n()

  const kpis = [
    {
      valor: '1,248',
      etiqueta: t('kpi.reconciled'),
      icono: CheckCircle2,
      colorIcono: 'text-emerald-500',
      bgIcono: 'bg-emerald-50 dark:bg-emerald-950/50',
      delta: t('kpi.reconciledDelta'),
      deltaPositivo: true,
    },
    {
      valor: '73',
      etiqueta: t('kpi.pending'),
      icono: Clock,
      colorIcono: 'text-amber-500',
      bgIcono: 'bg-amber-50 dark:bg-amber-950/50',
      delta: t('kpi.pendingDelta'),
      deltaPositivo: true,
    },
    {
      valor: '41',
      etiqueta: t('kpi.partial'),
      icono: CircleDashed,
      colorIcono: 'text-blue-500',
      bgIcono: 'bg-blue-50 dark:bg-blue-950/50',
      delta: t('kpi.partialDelta'),
      deltaPositivo: null,
    },
    {
      valor: '$28,950',
      etiqueta: t('kpi.recoverable'),
      icono: TrendingUp,
      colorIcono: 'text-emerald-500',
      bgIcono: 'bg-emerald-50 dark:bg-emerald-950/50',
      delta: t('kpi.recoverableDelta'),
      deltaPositivo: null,
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {kpis.map((kpi) => {
        const Icono = kpi.icono
        return (
          <Card key={kpi.etiqueta} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-2xl font-bold tracking-tight truncate">{kpi.valor}</p>
                  <p className="mt-0.5 text-sm text-muted-foreground leading-snug">{kpi.etiqueta}</p>
                  <p
                    className={`mt-2 text-xs font-medium ${
                      kpi.deltaPositivo === true
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : kpi.deltaPositivo === false
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-muted-foreground'
                    }`}
                  >
                    {kpi.delta}
                  </p>
                </div>
                <div className={`p-2 rounded-lg shrink-0 ${kpi.bgIcono}`}>
                  <Icono className={`h-5 w-5 ${kpi.colorIcono}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
