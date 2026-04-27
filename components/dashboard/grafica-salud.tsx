'use client'

import { useEffect, useCallback, useState } from 'react'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import type { TooltipProps } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { datosGraficaSalud } from '@/lib/mock-data'
import { useI18n } from '@/lib/i18n'

function SaludTooltip({ active, payload, label }: TooltipProps<number, string>) {
  const { t } = useI18n()
  if (!active || !payload?.length) return null

  const conciliadoEntry = payload.find((p) => p.dataKey === 'conciliado')
  const pendienteEntry  = payload.find((p) => p.dataKey === 'pendiente')

  const pctC  = conciliadoEntry?.value ?? 0
  const pctP  = pendienteEntry?.value  ?? 0
  const cntC  = (conciliadoEntry?.payload as Record<string, number>)?.totalConciliado ?? 0
  const cntP  = (pendienteEntry?.payload  as Record<string, number>)?.totalPendiente  ?? 0

  return (
    <div className="rounded-lg border border-border bg-popover px-4 py-3 shadow-md min-w-[180px]">
      <p className="mb-2 text-xs font-semibold text-popover-foreground">{label}</p>
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="text-xs text-muted-foreground">{t('chart.health.reconciled')}</span>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-popover-foreground">{pctC}%</span>
            <span className="ml-1.5 text-xs text-muted-foreground">({cntC} fact.)</span>
          </div>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400 shrink-0" />
            <span className="text-xs text-muted-foreground">{t('chart.health.pending')}</span>
          </div>
          <div className="text-right">
            <span className="text-xs font-bold text-popover-foreground">{pctP}%</span>
            <span className="ml-1.5 text-xs text-muted-foreground">({cntP} fact.)</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function GraficaSalud() {
  const { t } = useI18n()

  // Re-resolve on every render so theme switches are picked up immediately
  const [colors, setColors] = useState({
    border: '#e5e7eb',
    card: '#ffffff',
    muted: '#6b7280',
    cardForeground: '#111827',
  })

  const resolveColors = useCallback(() => {
    const style = getComputedStyle(document.documentElement)
    const resolve = (v: string) => style.getPropertyValue(v).trim()

    const el = document.createElement('div')
    document.body.appendChild(el)

    const toRgb = (cssVar: string) => {
      el.style.color = `oklch(${resolve(cssVar)})`
      return getComputedStyle(el).color || '#888'
    }

    setColors({
      border: toRgb('--border'),
      card: toRgb('--card'),
      muted: toRgb('--muted-foreground'),
      cardForeground: toRgb('--card-foreground'),
    })

    document.body.removeChild(el)
  }, [])

  useEffect(() => {
    resolveColors()
    // Re-resolve when next-themes toggles the `dark` class on <html>
    const observer = new MutationObserver(resolveColors)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    return () => observer.disconnect()
  }, [resolveColors])

  return (
    <Card className="col-span-8">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">{t('chart.health.title')}</CardTitle>
        <p className="text-sm text-muted-foreground">{t('chart.health.subtitle')}</p>
      </CardHeader>
      <CardContent className="pr-2">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={datosGraficaSalud} margin={{ top: 4, right: 16, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="colorConciliado" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorPendiente" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={colors.border} />
            <XAxis
              dataKey="dia"
              tick={{ fontSize: 11, fill: colors.muted }}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fontSize: 11, fill: colors.muted }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip content={<SaludTooltip />} />
            <Legend
              formatter={(value) => (
                <span style={{ color: colors.muted, fontSize: 12 }}>
                  {value === 'conciliado' ? t('chart.health.reconciled') : t('chart.health.pending')}
                </span>
              )}
            />
            <Area
              type="monotone"
              dataKey="conciliado"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#colorConciliado)"
            />
            <Area
              type="monotone"
              dataKey="pendiente"
              stroke="#f59e0b"
              strokeWidth={2}
              fill="url(#colorPendiente)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
