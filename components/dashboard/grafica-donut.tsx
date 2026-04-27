'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import type { TooltipProps } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { datosDonutPorPeriodo } from '@/lib/mock-data'
import { useI18n } from '@/lib/i18n'
import { usePeriodo } from '@/lib/periodo-context'
import type { Periodo } from '@/lib/mock-data'

const PERIODOS: { key: Periodo; es: string; en: string }[] = [
  { key: 'feb', es: 'Feb', en: 'Feb' },
  { key: 'mar', es: 'Mar', en: 'Mar' },
  { key: 'abr', es: 'Abr', en: 'Apr' },
]

const SUBTITLES: Record<Periodo, { es: string; en: string }> = {
  feb: { es: 'Febrero 2026', en: 'February 2026' },
  mar: { es: 'Marzo 2026', en: 'March 2026' },
  abr: { es: 'Abril 2026', en: 'April 2026' },
}

function DonutTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload?.length) return null
  const { name, value, payload: p } = payload[0]
  return (
    <div className="rounded-lg border border-border bg-popover px-3 py-2 shadow-md">
      <div className="flex items-center gap-2">
        <span
          className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
          style={{ backgroundColor: p?.color ?? '#888' }}
        />
        <span className="text-sm font-medium text-popover-foreground">{name}</span>
      </div>
      <p className="mt-1 text-lg font-bold text-popover-foreground">{value}%</p>
    </div>
  )
}

export function GraficaDonut() {
  const { t, lang } = useI18n()
  const { periodo, setPeriodo } = usePeriodo()
  const datosDonut = datosDonutPorPeriodo[periodo]
  const subtitle = SUBTITLES[periodo][lang]

  return (
    <Card className="col-span-4">
      <CardHeader className="pb-2 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-base font-semibold">{t('chart.donut.title')}</CardTitle>
          {/* Period filter tabs */}
          <div className="flex items-center gap-0.5 rounded-lg border border-border bg-muted/50 p-0.5">
            {PERIODOS.map((p) => (
              <button
                key={p.key}
                onClick={() => setPeriodo(p.key)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  periodo === p.key
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                aria-pressed={periodo === p.key}
                aria-label={lang === 'es' ? p.es : p.en}
              >
                {lang === 'es' ? p.es : p.en}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={datosDonut}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={80}
              paddingAngle={2}
              dataKey="value"
              label={({ cx, cy, midAngle, innerRadius, outerRadius, value }) => {
                const RADIAN = Math.PI / 180
                const radius = innerRadius + (outerRadius - innerRadius) * 0.5
                const x = cx + radius * Math.cos(-midAngle * RADIAN)
                const y = cy + radius * Math.sin(-midAngle * RADIAN)
                if (value === 0) return null
                return (
                  <text
                    x={x}
                    y={y}
                    fill="#ffffff"
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={11}
                    fontWeight={700}
                  >
                    {`${value}%`}
                  </text>
                )
              }}
              labelLine={false}
            >
              {datosDonut.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<DonutTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="mt-2 space-y-2">
          {datosDonut.map((item) => (
            <div key={item.name} className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-muted-foreground text-xs">{item.name}</span>
              </div>
              <span className="font-semibold text-xs tabular-nums">{item.value}%</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
