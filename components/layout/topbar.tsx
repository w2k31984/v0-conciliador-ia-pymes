'use client'

import { useState } from 'react'
import { Search, ChevronDown, Sparkles, Menu, Moon, Sun, Globe, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useTheme } from 'next-themes'
import { toast } from 'sonner'
import { useI18n } from '@/lib/i18n'
import { useSearch } from '@/lib/search-context'

interface TopbarProps {
  onMenuClick: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const [periodo, setPeriodo] = useState<'este' | 'anterior' | 'trimestre' | 'personalizado'>('este')
  const [cuenta, setCuenta] = useState('Chase Business ••4521')
  const [agentRunning, setAgentRunning] = useState(false)
  const { theme, setTheme } = useTheme()
  const { lang, setLang, t } = useI18n()
  const { query, setQuery } = useSearch()

  const periodos = [
    { key: 'este', label: t('topbar.periodoEste') },
    { key: 'anterior', label: t('topbar.periodoAnterior') },
    { key: 'trimestre', label: t('topbar.periodoTrimestre') },
    { key: 'personalizado', label: t('topbar.periodoPersonalizado') },
  ] as const

  const cuentas = [
    'Chase Business ••4521',
    'BoA Checking ••0918',
    t('topbar.allAccounts'),
  ]

  const periodoLabel = periodos.find((p) => p.key === periodo)?.label ?? periodos[0].label

  const handleRunAgent = () => {
    setAgentRunning(true)
    toast.promise(
      new Promise((resolve) => setTimeout(resolve, 2500)),
      {
        loading: t('topbar.agentLoading'),
        success: t('topbar.agentSuccess'),
        error: t('topbar.agentError'),
      },
    )
    setTimeout(() => setAgentRunning(false), 2500)
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/95 backdrop-blur px-4">
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 md:hidden shrink-0"
        onClick={onMenuClick}
      >
        <Menu className="h-4 w-4" />
        <span className="sr-only">{t('topbar.openMenu')}</span>
      </Button>

      {/* Period selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="h-8 gap-1.5 text-sm hidden sm:flex">
            {periodoLabel}
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {periodos.map((p) => (
            <DropdownMenuItem key={p.key} onClick={() => setPeriodo(p.key)}>
              {p.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Bank account selector */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="h-8 gap-1.5 text-sm hidden md:flex">
            {cuenta}
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start">
          {cuentas.map((c) => (
            <DropdownMenuItem key={c} onClick={() => setCuenta(c)}>
              {c}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Search */}
      <div className="flex-1 flex items-center min-w-0">
        <div className="relative w-full max-w-sm group">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground group-focus-within:text-foreground transition-colors" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('topbar.search')}
            aria-label={t('topbar.search')}
            className="h-9 w-full rounded-lg border border-border bg-muted/40 pl-9 pr-16 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:bg-background transition-all"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center h-4 w-4 rounded-full bg-muted-foreground/20 hover:bg-muted-foreground/30 transition-colors"
            >
              <X className="h-2.5 w-2.5 text-muted-foreground" />
            </button>
          ) : (
            <kbd className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground select-none">
              ⌘K
            </kbd>
          )}
        </div>
      </div>

      {/* Theme toggle — desktop */}
      <div className="hidden sm:flex items-center gap-0.5 rounded-lg border border-border bg-muted/60 p-0.5 shrink-0">
        <button
          onClick={() => setTheme('light')}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
            theme === 'light'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-label={t('topbar.themeLight')}
        >
          <Sun className="h-3.5 w-3.5" />
          <span>{t('topbar.themeLight')}</span>
        </button>
        <button
          onClick={() => setTheme('dark')}
          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all ${
            theme === 'dark'
              ? 'bg-background text-foreground shadow-sm'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          aria-label={t('topbar.themeDark')}
        >
          <Moon className="h-3.5 w-3.5" />
          <span>{t('topbar.themeDark')}</span>
        </button>
      </div>

      {/* Mobile theme toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 shrink-0 sm:hidden"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-label={t('topbar.themeToggle')}
      >
        <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      </Button>

      {/* Language toggle */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="h-9 gap-2 px-3 shrink-0 font-medium"
            aria-label={t('lang.label')}
          >
            <Globe className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs uppercase tracking-wide">{lang}</span>
            <ChevronDown className="h-3 w-3 text-muted-foreground" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-36">
          <DropdownMenuItem
            onClick={() => setLang('es')}
            className="flex items-center justify-between gap-3"
          >
            <span className="flex items-center gap-2">
              <span className="text-base leading-none">🇪🇸</span>
              <span>Español</span>
            </span>
            {lang === 'es' && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => setLang('en')}
            className="flex items-center justify-between gap-3"
          >
            <span className="flex items-center gap-2">
              <span className="text-base leading-none">🇺🇸</span>
              <span>English</span>
            </span>
            {lang === 'en' && <span className="h-1.5 w-1.5 rounded-full bg-primary" />}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Reconcile Now button */}
      <Button
        size="sm"
        className={`h-8 gap-1.5 shrink-0 ${agentRunning ? 'animate-pulse' : ''}`}
        onClick={handleRunAgent}
        disabled={agentRunning}
      >
        <Sparkles className={`h-3.5 w-3.5 ${agentRunning ? 'animate-spin' : ''}`} />
        <span className="hidden sm:block">{agentRunning ? t('topbar.processing') : t('topbar.reconcileNow')}</span>
      </Button>

      {/* User avatar */}
      <Avatar className="h-8 w-8 cursor-pointer shrink-0">
        <AvatarFallback className="bg-primary text-primary-foreground text-xs font-semibold">
          AD
        </AvatarFallback>
      </Avatar>
    </header>
  )
}
