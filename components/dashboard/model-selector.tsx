'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import { Cpu, Zap, Star, Lock, Check, ChevronDown, Sparkles, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { useI18n } from '@/lib/i18n'
import {
  useMembership,
  AI_MODELS,
  MEMBERSHIP_CONFIGS,
  isTierSufficient,
  type AIModel,
  type MembershipTier,
} from '@/lib/membership-context'

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function ScoreDots({ score, color }: { score: number; color: string }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={cn(
            'h-1.5 w-1.5 rounded-full',
            i < score ? color : 'bg-muted-foreground/20',
          )}
        />
      ))}
    </span>
  )
}

function TokenBar({
  used,
  total,
  color,
}: {
  used: number
  total: number
  color: string
}) {
  const pct = total === 0 ? 0 : Math.min(100, Math.round((used / total) * 100))
  const barColor =
    pct >= 90
      ? 'bg-red-500'
      : pct >= 70
      ? 'bg-amber-500'
      : color

  return (
    <div className="space-y-1">
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
        <div
          className={cn('h-full rounded-full transition-all duration-500', barColor)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-[11px] text-muted-foreground tabular-nums">
        {used.toLocaleString()} / {total.toLocaleString()} tokens ({pct}%)
      </p>
    </div>
  )
}

const BADGE_STYLES: Record<string, string> = {
  fast: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
  balanced: 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  powerful: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
}

const TIER_COLORS: Record<MembershipTier, string> = {
  Demo: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  Basic: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  Pro: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
}

const TIER_BAR_COLOR: Record<MembershipTier, string> = {
  Demo: 'bg-slate-500',
  Basic: 'bg-blue-500',
  Pro: 'bg-emerald-500',
}

// ---------------------------------------------------------------------------
// ModelCard
// ---------------------------------------------------------------------------
function ModelCard({
  model,
  isSelected,
  isLocked,
  onSelect,
  lang,
  t,
  tokensUsed,
  tokensTotal,
  tierBarColor,
}: {
  model: AIModel
  isSelected: boolean
  isLocked: boolean
  onSelect: () => void
  lang: 'es' | 'en'
  t: (k: any) => string
  tokensUsed: number
  tokensTotal: number
  tierBarColor: string
}) {
  return (
    <button
      onClick={isLocked ? undefined : onSelect}
      disabled={isLocked}
      aria-pressed={isSelected}
      className={cn(
        'w-full text-left rounded-xl border-2 p-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        isSelected
          ? 'border-primary bg-primary/5 shadow-sm'
          : isLocked
          ? 'border-border bg-muted/30 opacity-60 cursor-not-allowed'
          : 'border-border bg-card hover:border-primary/50 hover:bg-muted/40 cursor-pointer',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div
            className={cn(
              'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg',
              isSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground',
            )}
          >
            <Cpu className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-semibold truncate">{model.name}</span>
              <span className="text-[10px] text-muted-foreground">{model.provider}</span>
            </div>
            {model.badge && (
              <Badge className={cn('mt-0.5 h-4 text-[10px] px-1.5 capitalize', BADGE_STYLES[model.badge])}>
                {model.badge}
              </Badge>
            )}
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          {isLocked && (
            <span className={cn('flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium', TIER_COLORS[model.requiredTier])}>
              <Lock className="h-2.5 w-2.5" />
              {t('model.locked')} {model.requiredTier}
            </span>
          )}
          {isSelected && !isLocked && (
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Check className="h-3 w-3" />
            </span>
          )}
        </div>
      </div>

      <p className="mt-2 text-xs text-muted-foreground leading-relaxed">
        {model.description[lang]}
      </p>

      {/* Stats row */}
      <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
        <div className="space-y-1">
          <p className="text-muted-foreground">{t('model.speed')}</p>
          <ScoreDots score={model.speedScore} color="bg-sky-500" />
        </div>
        <div className="space-y-1">
          <p className="text-muted-foreground">{t('model.quality')}</p>
          <ScoreDots score={model.qualityScore} color="bg-amber-500" />
        </div>
        <div className="space-y-1">
          <p className="text-muted-foreground">{t('model.costPerK')}</p>
          <p className="font-medium text-foreground">${model.costPerKTokens.toFixed(2)}</p>
        </div>
      </div>

      {/* Token bar — only when not locked */}
      {!isLocked && tokensTotal > 0 && (
        <div className="mt-3 pt-3 border-t border-border">
          <p className="text-[11px] text-muted-foreground mb-1.5">{t('model.tokens')}</p>
          <TokenBar used={tokensUsed} total={tokensTotal} color={tierBarColor} />
        </div>
      )}
    </button>
  )
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export function ModelSelector() {
  const [open, setOpen] = useState(false)
  const { membership, setTier, selectedModel, setSelectedModel } = useMembership()
  const { t, lang } = useI18n()

  const tiers: MembershipTier[] = ['Demo', 'Basic', 'Pro']

  const handleSelect = (model: AIModel) => {
    setSelectedModel(model)
    setOpen(false)
    toast.success(`${t('model.changeSuccess')} ${model.name}`, { duration: 2500 })
  }

  const tokensForModel = membership.monthlyTokens[selectedModel.id]
  const usedPct =
    tokensForModel === 0 ? 0 : Math.min(100, Math.round((membership.usedTokens / tokensForModel) * 100))

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="h-9 gap-2 font-medium">
          <Cpu className="h-3.5 w-3.5 text-muted-foreground" />
          <span className="hidden sm:block text-xs">{selectedModel.name}</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </Button>
      </DialogTrigger>

      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border">
          <div className="flex items-center justify-between gap-4">
            <div>
              <DialogTitle className="text-base font-semibold flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                {t('model.title')}
              </DialogTitle>
              <p className="text-sm text-muted-foreground mt-0.5">{t('model.subtitle')}</p>
            </div>
            {/* Token summary for active model */}
            {tokensForModel > 0 && (
              <div className="hidden sm:flex flex-col items-end shrink-0">
                <div className="flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5 text-muted-foreground" />
                  <span className="text-xs font-medium">{usedPct}% {t('model.tokensUsed')}</span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  {membership.usedTokens.toLocaleString()} / {tokensForModel.toLocaleString()}
                </p>
              </div>
            )}
          </div>
        </DialogHeader>

        <div className="px-6 py-4 space-y-5">
          {/* Membership tier switcher */}
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-2">
              {t('model.membership')}
            </p>
            <div className="flex gap-2">
              {tiers.map((tier) => (
                <button
                  key={tier}
                  onClick={() => setTier(tier)}
                  className={cn(
                    'flex-1 rounded-lg border-2 py-2 text-sm font-medium transition-all',
                    membership.tier === tier
                      ? 'border-primary bg-primary text-primary-foreground shadow-sm'
                      : 'border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground',
                  )}
                >
                  {t(`model.plan${tier}` as any)}
                </button>
              ))}
            </div>
          </div>

          {/* Model cards */}
          <div className="grid gap-3">
            {AI_MODELS.map((model) => {
              const locked = !isTierSufficient(membership.tier, model.requiredTier)
              const tokensTotal = membership.monthlyTokens[model.id]
              return (
                <ModelCard
                  key={model.id}
                  model={model}
                  isSelected={selectedModel.id === model.id}
                  isLocked={locked}
                  onSelect={() => handleSelect(model)}
                  lang={lang}
                  t={t}
                  tokensUsed={membership.usedTokens}
                  tokensTotal={tokensTotal}
                  tierBarColor={TIER_BAR_COLOR[membership.tier]}
                />
              )
            })}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
