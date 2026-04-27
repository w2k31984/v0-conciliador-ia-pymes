'use client'

import { CheckCircle2, Building2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useI18n, type TranslationKey } from '@/lib/i18n'

const pasosConfig: {
  num: number
  icono: React.ElementType
  tituloKey: TranslationKey
  descKey: TranslationKey
}[] = [
  { num: 1, icono: Building2, tituloKey: 'empty.step1.title', descKey: 'empty.step1.desc' },
  { num: 2, icono: Sparkles, tituloKey: 'empty.step2.title', descKey: 'empty.step2.desc' },
  { num: 3, icono: Sparkles, tituloKey: 'empty.step3.title', descKey: 'empty.step3.desc' },
]

export function EstadoVacio() {
  const { t } = useI18n()

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-primary/10 mb-6">
        <Sparkles className="h-8 w-8 text-primary" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight mb-2">
        {t('empty.title')}
      </h2>
      <p className="text-muted-foreground text-sm max-w-md mb-10">
        {t('empty.subtitle')}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-2xl">
        {pasosConfig.map((paso) => {
          const Icono = paso.icono
          return (
            <div
              key={paso.num}
              className="flex-1 rounded-xl border border-border p-5 text-left space-y-3 hover:shadow-sm transition-shadow"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-muted text-sm font-bold">
                  {paso.num}
                </span>
                <CheckCircle2 className="h-5 w-5 text-muted-foreground/20" />
              </div>
              <div>
                <p className="font-semibold text-sm">{t(paso.tituloKey)}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{t(paso.descKey)}</p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="w-full h-8 text-xs"
                onClick={() => toast.info(`${t('empty.configuring')}: ${t(paso.tituloKey)}`)}
              >
                {t('empty.configure')}
              </Button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
