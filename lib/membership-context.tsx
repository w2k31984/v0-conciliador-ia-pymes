'use client'

import React, { createContext, useContext, useState } from 'react'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export type MembershipTier = 'Pro' | 'Basic' | 'Demo'
export type ModelId =
  | 'gpt-4o'
  | 'gpt-4o-mini'
  | 'claude-opus-4'
  | 'claude-haiku'
  | 'gemini-2-flash'

export interface AIModel {
  id: ModelId
  name: string
  provider: string
  description: { es: string; en: string }
  speedScore: number   // 1–5
  qualityScore: number // 1–5
  costPerKTokens: number
  contextWindow: string
  requiredTier: MembershipTier
  badge?: 'fast' | 'balanced' | 'powerful'
}

export interface MembershipConfig {
  tier: MembershipTier
  monthlyTokens: Record<ModelId, number>
  usedTokens: number
  color: string
  bgColor: string
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
export const AI_MODELS: AIModel[] = [
  {
    id: 'gpt-4o-mini',
    name: 'GPT-4o mini',
    provider: 'OpenAI',
    description: {
      es: 'Ideal para conciliaciones masivas. Rápido y eficiente en costo.',
      en: 'Ideal for bulk reconciliations. Fast and cost-efficient.',
    },
    speedScore: 5,
    qualityScore: 3,
    costPerKTokens: 0.15,
    contextWindow: '128K',
    requiredTier: 'Demo',
    badge: 'fast',
  },
  {
    id: 'gemini-2-flash',
    name: 'Gemini 2.0 Flash',
    provider: 'Google',
    description: {
      es: 'Excelente balance velocidad/calidad para análisis de documentos.',
      en: 'Excellent speed/quality balance for document analysis.',
    },
    speedScore: 4,
    qualityScore: 4,
    costPerKTokens: 0.10,
    contextWindow: '1M',
    requiredTier: 'Basic',
    badge: 'balanced',
  },
  {
    id: 'gpt-4o',
    name: 'GPT-4o',
    provider: 'OpenAI',
    description: {
      es: 'Alta precisión para casos complejos y facturas ambiguas.',
      en: 'High precision for complex cases and ambiguous invoices.',
    },
    speedScore: 3,
    qualityScore: 5,
    costPerKTokens: 2.50,
    contextWindow: '128K',
    requiredTier: 'Basic',
    badge: 'powerful',
  },
  {
    id: 'claude-haiku',
    name: 'Claude Haiku',
    provider: 'Anthropic',
    description: {
      es: 'Ultra-rápido para clasificaciones simples y alto volumen.',
      en: 'Ultra-fast for simple classifications and high volume.',
    },
    speedScore: 5,
    qualityScore: 3,
    costPerKTokens: 0.25,
    contextWindow: '200K',
    requiredTier: 'Basic',
    badge: 'fast',
  },
  {
    id: 'claude-opus-4',
    name: 'Claude Opus 4',
    provider: 'Anthropic',
    description: {
      es: 'El modelo más poderoso. Perfecto para auditorías y análisis profundos.',
      en: 'The most powerful model. Perfect for audits and deep analysis.',
    },
    speedScore: 2,
    qualityScore: 5,
    costPerKTokens: 15.00,
    contextWindow: '200K',
    requiredTier: 'Pro',
    badge: 'powerful',
  },
]

export const MEMBERSHIP_CONFIGS: Record<MembershipTier, MembershipConfig> = {
  Demo: {
    tier: 'Demo',
    monthlyTokens: {
      'gpt-4o-mini': 50_000,
      'gpt-4o': 0,
      'claude-opus-4': 0,
      'claude-haiku': 0,
      'gemini-2-flash': 0,
    },
    usedTokens: 12_400,
    color: 'text-slate-600',
    bgColor: 'bg-slate-100',
  },
  Basic: {
    tier: 'Basic',
    monthlyTokens: {
      'gpt-4o-mini': 500_000,
      'gpt-4o': 100_000,
      'claude-opus-4': 0,
      'claude-haiku': 200_000,
      'gemini-2-flash': 300_000,
    },
    usedTokens: 87_500,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  Pro: {
    tier: 'Pro',
    monthlyTokens: {
      'gpt-4o-mini': 2_000_000,
      'gpt-4o': 500_000,
      'claude-opus-4': 100_000,
      'claude-haiku': 1_000_000,
      'gemini-2-flash': 1_500_000,
    },
    usedTokens: 234_810,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50',
  },
}

const TIER_ORDER: MembershipTier[] = ['Demo', 'Basic', 'Pro']

export function isTierSufficient(
  userTier: MembershipTier,
  requiredTier: MembershipTier,
): boolean {
  return TIER_ORDER.indexOf(userTier) >= TIER_ORDER.indexOf(requiredTier)
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------
interface MembershipContextValue {
  membership: MembershipConfig
  setTier: (t: MembershipTier) => void
  selectedModel: AIModel
  setSelectedModel: (m: AIModel) => void
}

const MembershipContext = createContext<MembershipContextValue | null>(null)

export function MembershipProvider({ children }: { children: React.ReactNode }) {
  const [tier, setTierState] = useState<MembershipTier>('Pro')
  const [selectedModel, setSelectedModel] = useState<AIModel>(
    AI_MODELS.find((m) => m.id === 'gpt-4o') ?? AI_MODELS[0],
  )

  const setTier = (t: MembershipTier) => {
    setTierState(t)
    // If current model is no longer accessible, fall back to best available
    const current = selectedModel
    if (!isTierSufficient(t, current.requiredTier)) {
      const fallback =
        AI_MODELS.filter((m) => isTierSufficient(t, m.requiredTier)).at(-1) ?? AI_MODELS[0]
      setSelectedModel(fallback)
    }
  }

  const membership = MEMBERSHIP_CONFIGS[tier]

  return (
    <MembershipContext.Provider value={{ membership, setTier, selectedModel, setSelectedModel }}>
      {children}
    </MembershipContext.Provider>
  )
}

export function useMembership() {
  const ctx = useContext(MembershipContext)
  if (!ctx) throw new Error('useMembership must be used inside <MembershipProvider>')
  return ctx
}
