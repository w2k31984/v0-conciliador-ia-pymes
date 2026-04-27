'use client'

import React, { createContext, useContext, useState } from 'react'
import type { Periodo } from './mock-data'

interface PeriodoContextValue {
  periodo: Periodo
  setPeriodo: (p: Periodo) => void
}

const PeriodoContext = createContext<PeriodoContextValue | null>(null)

export function PeriodoProvider({ children }: { children: React.ReactNode }) {
  const [periodo, setPeriodo] = useState<Periodo>('abr')
  return (
    <PeriodoContext.Provider value={{ periodo, setPeriodo }}>
      {children}
    </PeriodoContext.Provider>
  )
}

export function usePeriodo() {
  const ctx = useContext(PeriodoContext)
  if (!ctx) throw new Error('usePeriodo must be used inside <PeriodoProvider>')
  return ctx
}
