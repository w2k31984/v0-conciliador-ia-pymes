'use client'

import { useState } from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MoreHorizontal, SearchX } from 'lucide-react'
import { filasReconciliacion, type FilaConciliacion, type EstadoConciliacion, type Periodo } from '@/lib/mock-data'
import { DetalleMatch } from './detalle-match'
import { useI18n } from '@/lib/i18n'
import { useSearch } from '@/lib/search-context'
import { usePeriodo } from '@/lib/periodo-context'

function BadgeEstado({ estado }: { estado: EstadoConciliacion }) {
  const { t } = useI18n()

  const map: Record<EstadoConciliacion, { labelKey: 'status.reconciled' | 'status.partial' | 'status.notFound' | 'status.duplicate'; className: string }> = {
    conciliado: {
      labelKey: 'status.reconciled',
      className: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-0',
    },
    parcial: {
      labelKey: 'status.partial',
      className: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 border-0',
    },
    no_encontrado: {
      labelKey: 'status.notFound',
      className: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300 border-0',
    },
    posible_duplicado: {
      labelKey: 'status.duplicate',
      className:
        'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-dashed border-amber-400',
    },
  }
  const { labelKey, className } = map[estado]
  return <Badge className={`${className} text-xs whitespace-nowrap`}>{t(labelKey)}</Badge>
}

function BarraConfianza({ valor }: { valor: number }) {
  const color =
    valor >= 90
      ? 'bg-emerald-500'
      : valor >= 70
        ? 'bg-amber-400'
        : 'bg-red-400'
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${valor}%` }} />
      </div>
      <span
        className={`text-xs font-medium ${
          valor >= 90
            ? 'text-emerald-600 dark:text-emerald-400'
            : valor >= 70
              ? 'text-amber-600 dark:text-amber-400'
              : 'text-red-600 dark:text-red-400'
        }`}
      >
        {valor}%
      </span>
    </div>
  )
}

const STATUS_SEARCH_KEYS: Record<EstadoConciliacion, string[]> = {
  conciliado:       ['conciliado', 'reconciled', 'conciliated'],
  parcial:          ['parcial', 'partial'],
  no_encontrado:    ['no encontrado', 'not found', 'sin match'],
  posible_duplicado:['posible duplicado', 'possible duplicate', 'duplicado', 'duplicate'],
}

const PERIODOS: { key: Periodo; labelEs: string; labelEn: string }[] = [
  { key: 'feb', labelEs: 'Febrero', labelEn: 'February' },
  { key: 'mar', labelEs: 'Marzo', labelEn: 'March' },
  { key: 'abr', labelEs: 'Abril', labelEn: 'April' },
]

const PREVIEW_LIMIT = 5

export function TablaConciliacion() {
  const [filaSeleccionada, setFilaSeleccionada] = useState<FilaConciliacion | null>(null)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [verTodos, setVerTodos] = useState(false)
  const { t, lang } = useI18n()
  const { query, setQuery } = useSearch()
  const { periodo, setPeriodo } = usePeriodo()

  const term = query.trim().toLowerCase()

  const filasPeriodo = filasReconciliacion.filter((f) => f.periodo === periodo)

  const filasFiltradas = term
    ? filasPeriodo.filter((f) => {
        const statusMatch = STATUS_SEARCH_KEYS[f.estado].some((k) => k.includes(term))
        return (
          f.factura.toLowerCase().includes(term) ||
          f.cliente.toLowerCase().includes(term) ||
          (f.transaccionBanco?.toLowerCase().includes(term) ?? false) ||
          f.rfc.toLowerCase().includes(term) ||
          f.descripcion.toLowerCase().includes(term) ||
          statusMatch
        )
      })
    : filasPeriodo

  const filasVisibles = verTodos ? filasFiltradas : filasFiltradas.slice(0, PREVIEW_LIMIT)
  const hayMas = filasFiltradas.length > PREVIEW_LIMIT

  const cambiarPeriodo = (p: Periodo) => {
    setPeriodo(p)
    setQuery('')
    setVerTodos(false)
  }

  const abrirDetalle = (fila: FilaConciliacion) => {
    setFilaSeleccionada(fila)
    setSheetOpen(true)
  }

  return (
    <>
      <Card>
        <CardHeader className="pb-3">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <CardTitle className="text-base font-semibold">
                  {t('table.title')}
                </CardTitle>
                {term && (
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    {filasFiltradas.length} {t('table.of')} {filasPeriodo.length}
                  </span>
                )}
              </div>
              {hayMas && (
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs"
                  onClick={() => setVerTodos((v) => !v)}
                >
                  {verTodos ? t('table.viewLess') : t('table.viewAll')}
                </Button>
              )}
            </div>
            {/* Period tabs */}
            <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/50 p-1 w-fit">
              {PERIODOS.map((p) => (
                <button
                  key={p.key}
                  onClick={() => cambiarPeriodo(p.key)}
                  className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                    periodo === p.key
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {lang === 'es' ? p.labelEs : p.labelEn}
                  <span className={`ml-1.5 inline-flex items-center justify-center rounded-full w-4 h-4 text-[10px] font-semibold ${
                    periodo === p.key ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                  }`}>
                    {filasReconciliacion.filter((f) => f.periodo === p.key).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="text-xs pl-6">{t('table.invoice')}</TableHead>
                  <TableHead className="text-xs">{t('table.client')}</TableHead>
                  <TableHead className="text-xs hidden sm:table-cell">{t('table.date')}</TableHead>
                  <TableHead className="text-xs text-right">{t('table.amount')}</TableHead>
                  <TableHead className="text-xs hidden lg:table-cell">{t('table.bankTx')}</TableHead>
                  <TableHead className="text-xs">{t('table.status')}</TableHead>
                  <TableHead className="text-xs hidden md:table-cell">{t('table.confidence')}</TableHead>
                  <TableHead className="text-xs text-right pr-4">{t('table.actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filasFiltradas.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="py-12 text-center">
                      <div className="flex flex-col items-center gap-3 text-muted-foreground">
                        <SearchX className="h-8 w-8 opacity-40" />
                        <p className="text-sm font-medium">
                          {t('table.noResults')}{' '}
                          <span className="text-foreground">&ldquo;{query}&rdquo;</span>
                        </p>
                        <button
                          onClick={() => setQuery('')}
                          className="text-xs text-primary underline-offset-2 hover:underline"
                        >
                          {t('table.clearSearch')}
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
                {filasVisibles.map((fila) => (
                  <TableRow
                    key={fila.id}
                    className="cursor-pointer hover:bg-muted/50 transition-colors"
                    onClick={() => abrirDetalle(fila)}
                  >
                    <TableCell className="pl-6 font-mono text-xs font-medium whitespace-nowrap">
                      {fila.factura}
                    </TableCell>
                    <TableCell className="text-sm">
                      <span className="line-clamp-1 max-w-[140px]">{fila.cliente}</span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground hidden sm:table-cell whitespace-nowrap tabular-nums">
                      {fila.fecha}
                    </TableCell>
                    <TableCell className="text-sm font-semibold text-right whitespace-nowrap">
                      ${fila.monto.toLocaleString('es-MX')}
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground hidden lg:table-cell font-mono whitespace-nowrap">
                      {fila.transaccionBanco ?? (
                        <span className="text-muted-foreground/50">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <BadgeEstado estado={fila.estado} />
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <BarraConfianza valor={fila.confianza} />
                    </TableCell>
                    <TableCell className="text-right pr-4" onClick={(e) => e.stopPropagation()}>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => abrirDetalle(fila)}
                      >
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">{t('table.openDetail')}</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <DetalleMatch
        fila={filaSeleccionada}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
      />
    </>
  )
}
