'use client'

import React, { useMemo, useState } from 'react'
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
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChevronDown, ChevronRight, Search, Filter } from 'lucide-react'
import { logsAuditoria } from '@/lib/mock-data'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useI18n } from '@/lib/i18n'

const accionesUnicas = ['Todas', ...Array.from(new Set(logsAuditoria.map((l) => l.accion)))]

const colorAccion: Record<string, string> = {
  BuscarCandidatos: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  CalcularScore: 'bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300',
  ValidarReglas: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300',
  ClasificarEstado: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  GenerarInsights: 'bg-pink-100 text-pink-700 dark:bg-pink-950 dark:text-pink-300',
  DetectarDuplicados: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
}

export default function AuditoriaPage() {
  const { t } = useI18n()
  const [busqueda, setBusqueda] = useState('')
  const [filtroAccion, setFiltroAccion] = useState('Todas')
  const [expandidos, setExpandidos] = useState<Set<string>>(new Set())

  const toggleExpandir = (id: string) => {
    setExpandidos((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const logsFiltrados = logsAuditoria.filter((log) => {
    const coincideBusqueda =
      !busqueda ||
      log.accion.toLowerCase().includes(busqueda.toLowerCase()) ||
      log.entrada.toLowerCase().includes(busqueda.toLowerCase()) ||
      log.salida.toLowerCase().includes(busqueda.toLowerCase())
    const coincideAccion = filtroAccion === 'Todas' || log.accion === filtroAccion
    return coincideBusqueda && coincideAccion
  })

  const totalTokens = useMemo(
    () => logsFiltrados.reduce((s, l) => s + l.tokens, 0),
    [logsFiltrados],
  )
  const duracionTotal = useMemo(
    () => logsFiltrados.reduce((s, l) => s + l.duracionMs, 0),
    [logsFiltrados],
  )

  const allLabel = t('audit.allActions')

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-screen-xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight">{t('audit.title')}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {t('audit.subtitle')}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: t('audit.totalLogs'), valor: String(logsAuditoria.length) },
          { label: t('audit.tokensUsed'), valor: String(totalTokens) },
          { label: t('audit.totalDuration'), valor: `${(duracionTotal / 1000).toFixed(1)}s` },
          { label: t('audit.modelsUsed'), valor: '2 (GPT-4o, mini)' },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4">
              <p className="text-lg font-bold">{s.valor}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            placeholder={t('audit.searchPlaceholder')}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-9 gap-1.5">
              <Filter className="h-3.5 w-3.5" />
              {filtroAccion === 'Todas' ? allLabel : filtroAccion}
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            {accionesUnicas.map((a) => (
              <DropdownMenuItem key={a} onClick={() => setFiltroAccion(a)}>
                {a === 'Todas' ? allLabel : a}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">
            {t('audit.tableTitle')} ({logsFiltrados.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="pl-4 w-8"></TableHead>
                  <TableHead className="text-xs whitespace-nowrap">{t('audit.timestamp')}</TableHead>
                  <TableHead className="text-xs">{t('audit.action')}</TableHead>
                  <TableHead className="text-xs hidden md:table-cell">{t('audit.input')}</TableHead>
                  <TableHead className="text-xs hidden lg:table-cell">{t('audit.output')}</TableHead>
                  <TableHead className="text-xs hidden sm:table-cell">{t('audit.model')}</TableHead>
                  <TableHead className="text-xs text-right hidden sm:table-cell">{t('audit.tokens')}</TableHead>
                  <TableHead className="text-xs text-right">{t('audit.duration')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logsFiltrados.map((log) => (
                  <React.Fragment key={log.id}>
                    <TableRow
                      className="cursor-pointer hover:bg-muted/50 transition-colors"
                      onClick={() => toggleExpandir(log.id)}
                    >
                      <TableCell className="pl-4">
                        {expandidos.has(log.id) ? (
                          <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                        ) : (
                          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                        )}
                      </TableCell>
                      <TableCell className="text-xs font-mono text-muted-foreground whitespace-nowrap">
                        {log.timestamp}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-xs border-0 ${colorAccion[log.accion] ?? 'bg-muted text-muted-foreground'}`}
                        >
                          {log.accion}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground hidden md:table-cell max-w-[200px]">
                        <span className="line-clamp-1">{log.entrada}</span>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground hidden lg:table-cell max-w-[200px]">
                        <span className="line-clamp-1">{log.salida}</span>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        <span className="text-xs font-mono bg-muted px-1.5 py-0.5 rounded text-muted-foreground">
                          {log.modelo}
                        </span>
                      </TableCell>
                      <TableCell className="text-xs text-right tabular-nums hidden sm:table-cell">
                        {log.tokens}
                      </TableCell>
                      <TableCell className="text-xs text-right tabular-nums pr-4">
                        {log.duracionMs}ms
                      </TableCell>
                    </TableRow>

                    {/* Expanded JSON row */}
                    {expandidos.has(log.id) && (
                      <TableRow className="bg-muted/30 hover:bg-muted/30">
                        <TableCell colSpan={8} className="px-6 py-3">
                          <div className="space-y-2">
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                              {t('audit.jsonTitle')}
                            </p>
                            <pre className="text-[11px] font-mono bg-muted rounded-lg p-3 overflow-x-auto text-foreground/80 leading-relaxed">
                              {JSON.stringify(log.jsonCompleto, null, 2)}
                            </pre>
                            <div className="text-xs text-muted-foreground">
                              <strong>{t('audit.input.label')}:</strong> {log.entrada}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              <strong>{t('audit.output.label')}:</strong> {log.salida}
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
