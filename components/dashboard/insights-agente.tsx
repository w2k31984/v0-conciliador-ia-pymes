'use client'

import { Sparkles, ChevronRight } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useI18n } from '@/lib/i18n'

export function InsightAgente() {
  const { t } = useI18n()

  const insights = [
    { id: 1, textoKey: 'insights.1' as const, actionKey: 'insights.1.action' as const },
    { id: 2, textoKey: 'insights.2' as const, actionKey: 'insights.2.action' as const },
    { id: 3, textoKey: 'insights.3' as const, actionKey: 'insights.3.action' as const },
    { id: 4, textoKey: 'insights.4' as const, actionKey: null },
    { id: 5, textoKey: 'insights.5' as const, actionKey: null },
  ]

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center h-7 w-7 rounded-lg bg-primary/10">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
          <CardTitle className="text-base font-semibold">{t('insights.title')}</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {insights.map((insight) => (
            <li
              key={insight.id}
              className="flex items-start justify-between gap-3 rounded-lg bg-muted/50 p-3"
            >
              <div className="flex gap-2">
                <Sparkles className="h-3.5 w-3.5 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-foreground/80 leading-relaxed">{t(insight.textoKey)}</p>
              </div>
              {insight.actionKey && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-7 shrink-0 text-xs gap-0.5 px-2"
                  onClick={() => toast.success(`${t('insights.actionApplied')}: ${t(insight.actionKey!)}`)}
                >
                  {t(insight.actionKey)}
                  <ChevronRight className="h-3 w-3" />
                </Button>
              )}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
