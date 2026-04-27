'use client'

import { useState } from 'react'
import { Sidebar } from './sidebar'
import { Topbar } from './topbar'
import { I18nProvider } from '@/lib/i18n'
import { SearchProvider } from '@/lib/search-context'
import { MembershipProvider } from '@/lib/membership-context'
import { PeriodoProvider } from '@/lib/periodo-context'

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <I18nProvider>
    <MembershipProvider>
    <SearchProvider>
    <PeriodoProvider>
      <div className="flex h-screen overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden md:flex">
          <Sidebar />
        </div>

        {/* Mobile Sidebar Drawer */}
        <Sidebar
          mobile
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />

        {/* Main content */}
        <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          <main className="flex-1 overflow-y-auto bg-background">
            {children}
          </main>
        </div>
      </div>
    </PeriodoProvider>
    </SearchProvider>
    </MembershipProvider>
    </I18nProvider>
  )
}
