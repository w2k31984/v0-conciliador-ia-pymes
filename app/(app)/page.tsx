'use client'

import { Button } from '@/components/ui/button'
import { Play } from 'lucide-react'
import { KpiCards } from '@/components/dashboard/kpi-cards'
import { GraficaSalud } from '@/components/dashboard/grafica-salud'
import { GraficaDonut } from '@/components/dashboard/grafica-donut'
import { TablaConciliacion } from '@/components/dashboard/tabla-conciliacion'
import { InsightAgente } from '@/components/dashboard/insights-agente'
import { ModelSelector } from '@/components/dashboard/model-selector'
import { UploadModal } from '@/components/dashboard/upload-modal'
import { useI18n } from '@/lib/i18n'

export default function DashboardPage() {
  const { t } = useI18n()

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-screen-2xl mx-auto">
      {/* Hero header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-balance">
            {t('dash.title')}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {t('dash.subtitle')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          <ModelSelector />
          <UploadModal />
          <Button size="sm" className="gap-1.5 h-9">
            <Play className="h-4 w-4" />
            {t('dash.runAgent')}
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <KpiCards />

      {/* Charts row */}
      <div className="grid grid-cols-4 gap-4 lg:grid-cols-12">
        <div className="col-span-4 lg:col-span-8">
          <GraficaSalud />
        </div>
        <div className="col-span-4 lg:col-span-4">
          <GraficaDonut />
        </div>
      </div>

      {/* Table + Insights */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <TablaConciliacion />
        </div>
        <div className="xl:col-span-1">
          <InsightAgente />
        </div>
      </div>
    </div>
  )
}
