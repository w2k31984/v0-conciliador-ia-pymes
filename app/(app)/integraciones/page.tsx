'use client'

import { useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Plug, RefreshCcw } from 'lucide-react'
import { toast } from 'sonner'
import { useI18n } from '@/lib/i18n'

type EstadoIntegracion = 'conectado' | 'no_conectado'

interface Integracion {
  id: string
  nombre: string
  descripcion: { es: string; en: string }
  estado: EstadoIntegracion
  nota?: string
  emoji: string
  categoriaKey: 'int.cat.accounting' | 'int.cat.banking' | 'int.cat.payments' | 'int.cat.infra' | 'int.cat.productivity' | 'int.cat.erp'
}

const integracionesIniciales: Integracion[] = [
  {
    id: 'quickbooks',
    nombre: 'QuickBooks Online',
    descripcion: { es: 'Sincroniza facturas y asientos contables automáticamente', en: 'Automatically sync invoices and accounting entries' },
    estado: 'conectado',
    emoji: '📊',
    categoriaKey: 'int.cat.accounting',
  },
  {
    id: 'xero',
    nombre: 'Xero',
    descripcion: { es: 'Alternativa a QuickBooks para LATAM y España', en: 'QuickBooks alternative for LATAM and Spain' },
    estado: 'no_conectado',
    emoji: '📈',
    categoriaKey: 'int.cat.accounting',
  },
  {
    id: 'chase',
    nombre: 'Chase Business',
    descripcion: { es: 'Importa estados de cuenta en tiempo real vía Plaid', en: 'Import real-time bank statements via Plaid' },
    estado: 'conectado',
    nota: 'vía Plaid',
    emoji: '🏦',
    categoriaKey: 'int.cat.banking',
  },
  {
    id: 'boa',
    nombre: 'Bank of America',
    descripcion: { es: 'Conecta tu cuenta de Bank of America para conciliar', en: 'Connect your Bank of America account to reconcile' },
    estado: 'no_conectado',
    emoji: '🏛️',
    categoriaKey: 'int.cat.banking',
  },
  {
    id: 'plaid',
    nombre: 'Plaid',
    descripcion: { es: 'Capa unificada para más de 12,000 bancos en USA y LATAM', en: 'Unified layer for over 12,000 banks in USA and LATAM' },
    estado: 'conectado',
    nota: 'Activo',
    emoji: '🔗',
    categoriaKey: 'int.cat.infra',
  },
  {
    id: 'stripe',
    nombre: 'Stripe',
    descripcion: { es: 'Concilia cargos y pagos de Stripe automáticamente', en: 'Automatically reconcile Stripe charges and payments' },
    estado: 'conectado',
    emoji: '💳',
    categoriaKey: 'int.cat.payments',
  },
  {
    id: 'gsheets',
    nombre: 'Google Sheets',
    descripcion: { es: 'Para clientes que aún usan hojas de cálculo', en: 'For clients still using spreadsheets' },
    estado: 'no_conectado',
    emoji: '📋',
    categoriaKey: 'int.cat.productivity',
  },
  {
    id: 'netsuite',
    nombre: 'NetSuite',
    descripcion: { es: 'Para PyMEs en transición hacia un ERP completo', en: 'For SMBs transitioning to a full ERP' },
    estado: 'no_conectado',
    emoji: '⚙️',
    categoriaKey: 'int.cat.erp',
  },
]

const categoriaKeys = [
  'int.cat.all',
  'int.cat.accounting',
  'int.cat.banking',
  'int.cat.payments',
  'int.cat.infra',
  'int.cat.productivity',
  'int.cat.erp',
] as const

export default function IntegracionesPage() {
  const { lang, t } = useI18n()
  const [integraciones, setIntegraciones] = useState(integracionesIniciales)
  const [filtroKey, setFiltroKey] = useState<typeof categoriaKeys[number]>('int.cat.all')

  const conectar = (id: string) => {
    setIntegraciones((prev) =>
      prev.map((i) => (i.id === id ? { ...i, estado: 'conectado' as const } : i)),
    )
    const nombre = integraciones.find((i) => i.id === id)?.nombre
    toast.success(`${nombre} ${t('int.connectedMsg')}`)
  }

  const desconectar = (id: string) => {
    setIntegraciones((prev) =>
      prev.map((i) => (i.id === id ? { ...i, estado: 'no_conectado' as const } : i)),
    )
    const nombre = integraciones.find((i) => i.id === id)?.nombre
    toast.info(`${nombre} ${t('int.disconnectedMsg')}`)
  }

  const filtradas =
    filtroKey === 'int.cat.all'
      ? integraciones
      : integraciones.filter((i) => i.categoriaKey === filtroKey)

  const conectadas = integraciones.filter((i) => i.estado === 'conectado').length

  return (
    <div className="p-4 md:p-6 space-y-6 max-w-screen-xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold tracking-tight">{t('int.title')}</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          {conectadas} {t('int.subtitle').replace('{n}', String(integraciones.length))}
        </p>
      </div>

      {/* Category filters */}
      <div className="flex flex-wrap gap-2">
        {categoriaKeys.map((key) => (
          <Button
            key={key}
            variant={filtroKey === key ? 'default' : 'outline'}
            size="sm"
            className="h-8 text-xs"
            onClick={() => setFiltroKey(key)}
          >
            {t(key)}
          </Button>
        ))}
      </div>

      {/* Integrations grid */}
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtradas.map((int) => (
          <Card key={int.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex flex-col gap-3 h-full">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{int.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold leading-tight">{int.nombre}</p>
                    <p className="text-[10px] text-muted-foreground">{t(int.categoriaKey)}</p>
                  </div>
                </div>
                {int.estado === 'conectado' ? (
                  <Badge className="bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 border-0 text-[10px] shrink-0">
                    <CheckCircle2 className="h-2.5 w-2.5 mr-1" />
                    {int.nota ?? t('int.connected')}
                  </Badge>
                ) : (
                  <Badge variant="outline" className="text-[10px] shrink-0 text-muted-foreground">
                    {t('int.notConnected')}
                  </Badge>
                )}
              </div>

              <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                {int.descripcion[lang]}
              </p>

              <div className="flex gap-2">
                {int.estado === 'conectado' ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 text-xs flex-1 gap-1"
                      onClick={() => toast.info(`${t('int.syncing')} ${int.nombre}…`)}
                    >
                      <RefreshCcw className="h-3 w-3" />
                      {t('int.sync')}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs text-muted-foreground"
                      onClick={() => desconectar(int.id)}
                    >
                      {t('int.disconnect')}
                    </Button>
                  </>
                ) : (
                  <Button
                    size="sm"
                    className="h-8 text-xs flex-1 gap-1"
                    onClick={() => conectar(int.id)}
                  >
                    <Plug className="h-3 w-3" />
                    {t('int.connect')}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
