'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  RefreshCcw,
  FileText,
  Building2,
  SlidersHorizontal,
  Plug,
  ClipboardList,
  Settings,
  Sparkles,
  X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { useI18n, type TranslationKey } from '@/lib/i18n'

const navConfig: { href: string; labelKey: TranslationKey; icon: React.ElementType }[] = [
  { href: '/', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { href: '/conciliaciones', labelKey: 'nav.conciliaciones', icon: RefreshCcw },
  { href: '/facturas', labelKey: 'nav.facturas', icon: FileText },
  { href: '/banco', labelKey: 'nav.banco', icon: Building2 },
  { href: '/reglas', labelKey: 'nav.reglas', icon: SlidersHorizontal },
  { href: '/integraciones', labelKey: 'nav.integraciones', icon: Plug },
  { href: '/auditoria', labelKey: 'nav.auditoria', icon: ClipboardList },
  { href: '/configuracion', labelKey: 'nav.configuracion', icon: Settings },
]

interface SidebarProps {
  open?: boolean
  onClose?: () => void
  mobile?: boolean
}

export function Sidebar({ open, onClose, mobile }: SidebarProps) {
  const pathname = usePathname()
  const { t } = useI18n()

  return (
    <>
      {/* Overlay for mobile */}
      {mobile && open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={cn(
          'flex flex-col h-full bg-muted/40 border-r border-border w-[240px] shrink-0',
          mobile &&
            'fixed inset-y-0 left-0 z-50 transition-transform duration-300 md:hidden',
          mobile && !open && '-translate-x-full',
          mobile && open && 'translate-x-0',
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between gap-2 px-4 py-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold leading-tight">AI Reconciler</span>
              <span className="text-[10px] text-muted-foreground leading-tight">PyME Edition</span>
            </div>
          </div>
          {mobile && (
            <Button variant="ghost" size="icon" onClick={onClose} className="h-7 w-7">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-3 px-2">
          <ul className="space-y-0.5">
            {navConfig.map((item) => {
              const Icon = item.icon
              const isActive =
                item.href === '/' ? pathname === '/' : pathname.startsWith(item.href)
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={mobile ? onClose : undefined}
                    className={cn(
                      'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors',
                      isActive
                        ? 'bg-background text-foreground font-medium shadow-sm'
                        : 'text-muted-foreground hover:bg-background/60 hover:text-foreground',
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {t(item.labelKey)}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Bottom user section */}
        <div className="border-t border-border px-4 py-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-8 w-8">
              <AvatarFallback className="bg-emerald-100 text-emerald-700 text-xs font-semibold">
                AD
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">Acme Distribution SA</p>
              <p className="text-[10px] text-muted-foreground truncate">admin@acmedist.mx</p>
            </div>
            <Badge className="bg-emerald-100 text-emerald-700 text-[10px] px-1.5 py-0.5 shrink-0 hover:bg-emerald-100">
              Pro
            </Badge>
          </div>
        </div>
      </aside>
    </>
  )
}
