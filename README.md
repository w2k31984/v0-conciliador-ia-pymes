# Conciliador IA — PyME

Plataforma de conciliacion financiera impulsada por inteligencia artificial, disenada para pequenas y medianas empresas. La aplicacion automatiza el cruce de facturas contra movimientos bancarios, proporciona una tabla de conciliacion con puntuacion de confianza por registro y presenta los insights generados por el agente IA, todo desde un panel responsivo y bilingue (espanol / ingles).

Sitio del proyecto en demo.
https://v0-conciliador-ia-pymes.vercel.app/

---

## Funcionalidades

- **Panel de conciliacion IA** — tarjetas KPI, grafica de area (salud de conciliacion), grafica de dona (distribucion por estado) y tabla de matches filtrable con barras de confianza por fila.
- **Hoja de detalle del match** — comparacion lado a lado de factura vs. movimiento bancario, linea de tiempo de evidencias y acciones de Aprobar / Rechazar / Aclarar con un solo clic.
- **Busqueda global** — filtro en tiempo real sobre numero de factura, nombre del cliente, RFC, referencia bancaria, descripcion y estado en ambos idiomas.
- **Selector de modelo IA** — elige el mejor modelo (GPT-4o mini, Gemini 2 Flash, GPT-4o, Claude Haiku, Claude Opus) segun tu plan de membresia (Demo / Basic / Pro) con un medidor de tokens en vivo.
- **Carga de archivos** — modal de arrastrar y soltar para facturas (XML, PDF) y estados de cuenta (CSV, XLSX, OFX) con barras de progreso por archivo y notificaciones de exito.
- **Pagina de integraciones** — conectar y desconectar integraciones con ERP, SAT, bancos y sistemas de contabilidad.
- **Registro de auditoria** — tabla expandible con trazabilidad del agente, visor de payload JSON, filtros por tipo de accion y estadisticas de tokens y duracion.
- **Interfaz bilingue** — traduccion completa espanol / ingles mediante un contexto React personalizado (`lib/i18n.tsx`); cambia de idioma desde la barra superior sin recargar la pagina.
- **Tema claro / oscuro** — selector segmentado en la barra superior; persistido mediante `next-themes`.
- **Diseno responsivo** — barra lateral colapsable en escritorio y cajón movil con superposición.

---

## Tecnologias utilizadas

| Capa | Tecnologia | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.2.4 |
| Lenguaje | TypeScript | 5.7.3 |
| Runtime de UI | React | 19 |
| Estilos | Tailwind CSS v4 | 4.2.x |
| Biblioteca de componentes | shadcn/ui (primitivos Radix UI) | latest |
| Graficas | Recharts | 2.15.0 |
| Iconos | Lucide React | 0.564.x |
| Notificaciones toast | Sonner | 1.7.1 |
| Gestion de tema | next-themes | 0.4.6 |
| Manejo de formularios | React Hook Form + Zod | 7.x / 3.x |
| Utilidades de fecha | date-fns | 4.1.0 |
| Gestor de paquetes | pnpm | — |

### Capas de contexto personalizadas

| Contexto | Archivo | Proposito |
|---|---|---|
| `I18nProvider` | `lib/i18n.tsx` | Estado del idioma y helper de traduccion `t()` |
| `SearchProvider` | `lib/search-context.tsx` | Consulta de busqueda global compartida entre la barra superior y la tabla de conciliacion |
| `MembershipProvider` | `lib/membership-context.tsx` | Plan de membresia, modelo IA activo y seguimiento de tokens |

---

## Estructura del proyecto

```
.
├── app/
│   ├── layout.tsx                  # Layout raiz — fuentes, ThemeProvider, Toaster
│   ├── globals.css                 # Tokens de tema Tailwind v4 + estilos base
│   └── (app)/
│       ├── layout.tsx              # Shell de la app (sidebar + topbar)
│       ├── page.tsx                # Dashboard principal
│       ├── auditoria/page.tsx      # Registro de auditoria del agente
│       ├── integraciones/page.tsx  # Integraciones con terceros
│       ├── conciliaciones/page.tsx
│       ├── facturas/page.tsx
│       ├── banco/page.tsx
│       ├── reglas/page.tsx
│       └── configuracion/page.tsx
├── components/
│   ├── layout/
│   │   ├── app-shell.tsx           # Composicion de proveedores + layout flex
│   │   ├── sidebar.tsx             # Barra lateral de navegacion (escritorio + cajón movil)
│   │   └── topbar.tsx              # Busqueda, selector de idioma, selector de tema
│   ├── dashboard/
│   │   ├── kpi-cards.tsx
│   │   ├── grafica-salud.tsx       # Grafica de area
│   │   ├── grafica-donut.tsx       # Grafica de dona
│   │   ├── tabla-conciliacion.tsx  # Tabla de conciliacion filtrable
│   │   ├── detalle-match.tsx       # Hoja de detalle del match
│   │   ├── insights-agente.tsx     # Tarjeta de recomendaciones del agente
│   │   ├── model-selector.tsx      # Dialogo de modelo IA y membresia
│   │   ├── upload-modal.tsx        # Dialogo de carga de archivos
│   │   └── estado-vacio.tsx        # Estado vacio / onboarding
│   ├── theme-provider.tsx
│   └── ui/                         # Primitivos de shadcn/ui
├── lib/
│   ├── i18n.tsx                    # Diccionario de traducciones (ES / EN)
│   ├── search-context.tsx          # Estado global de busqueda
│   ├── membership-context.tsx      # Estado de membresia, modelo y tokens
│   ├── mock-data.ts                # Datos de ejemplo para conciliacion
│   └── utils.ts                    # Utilidad cn() para clases
├── next.config.mjs
├── package.json
└── tsconfig.json
```

---

## Requisitos previos

- **Node.js** >= 18.17 (se recomienda la version LTS)
- **pnpm** >= 9 — instalar con `npm install -g pnpm`

---

## Ejecutar en local

### 1. Clonar el repositorio

```bash
git clone https://github.com/<tu-org>/<tu-repo>.git
cd <tu-repo>
```

### 2. Instalar dependencias

```bash
pnpm install
```

### 3. Iniciar el servidor de desarrollo

```bash
pnpm dev
```

La aplicacion estara disponible en [http://localhost:3000](http://localhost:3000).

### 4. Compilar para produccion

```bash
pnpm build
pnpm start
```

### 5. Linting

```bash
pnpm lint
```

---

## Variables de entorno

Este proyecto utiliza unicamente datos de ejemplo y no requiere variables de entorno para ejecutarse en local. Al conectar integraciones reales (SAT, ERP, APIs bancarias o un proveedor de IA), agrega las claves correspondientes en un archivo `.env.local` en la raiz del proyecto:

```env
# Ejemplo — reemplaza con valores reales
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
DATABASE_URL=postgresql://...
```

Nunca subas `.env.local` al control de versiones — ya esta incluido en `.gitignore`.

---

## Despliegue

El proyecto esta optimizado para [Vercel](https://vercel.com). Haz push a tu rama conectada de GitHub y Vercel compilara y desplegara automaticamente. Para otras plataformas, ejecuta `pnpm build` y sirve el directorio de salida `.next`.

---

## Contribuciones

1. Haz un fork del repositorio y crea una rama de funcionalidad (`git checkout -b feat/mi-funcionalidad`).
2. Confirma tus cambios siguiendo la convencion [Conventional Commits](https://www.conventionalcommits.org/).
3. Abre un Pull Request contra la rama `main`.

---

## Licencia

MIT — consulta el archivo `LICENSE` para mas detalles.
