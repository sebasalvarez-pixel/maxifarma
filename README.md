# Ecosistema MAXAR Holding Group

Portal corporativo de MAXAR (`/`), MAXIFARMA (`/maxifarma`) y D&M Dotaciones Médicas y Suministros (`/dym`). Ver `docs/ECOSISTEMA.md`.

## MAXIFARMA INC SAS — Plataforma web

Sitio institucional + e-commerce condicionado a habilitación sanitaria + portal B2B + panel administrativo.
Estado: **Fases 1 y 2 completadas** (sitio público, tienda en vista previa, base de datos, usuarios, roles, panel y CMS básico). No está en producción.

## Stack
Next.js 16 (App Router, Cache Components/PPR) · React 19 · TypeScript estricto · Tailwind CSS 4 · Zod · Lucide · Vitest.
Previsto para siguientes fases: Supabase (Postgres, Auth, RLS, Storage), TanStack Table, Recharts, React Hook Form, Wompi sandbox.

## Comandos
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run check      # typecheck + lint + tests
npm run build && npm start
```

## Estructura
```
src/
  app/
    layout.tsx               raíz: fuente, metadata, noindex por defecto
    (public)/                sitio público (header, footer, WhatsApp, JSON-LD Organization)
      page.tsx               inicio (11 secciones)
      nosotros/ soluciones/[slug] especialidades/[slug] catalogo/
      instituciones/ cotizar/ contacto/ recursos/ legal/[slug]
    sitemap.ts robots.ts not-found.tsx
  components/
    brand/      Logo (SVG original), Isotype, PulseLine decorativa
    layout/     Header (mega menú + drawer móvil accesibles), Footer, WhatsAppFab
    ui/         Button, Container/Section/SectionHeading, Card/LinkCard/Badge/Notice, Reveal, Breadcrumbs, Icon
    sections/   PageHero, CtaBand
    forms/      ContactForm (useActionState, errores inline, antispam)
  config/       site.ts (datos corporativos), content.ts (textos), navigation.ts, flags.ts (servidor)
  domain/       compliance.ts — reglas sanitarias base (denegar por defecto)
  server/       contact/ (schema Zod, server action, entrega por correo), rate-limit.ts
public/branding/  logo original, logo con margen recortado (cabecera), isotipo
tests/            Vitest
```

## Fase 2: base de datos, usuarios y panel
- **Base de datos**: migraciones en `supabase/migrations` (perfiles, roles, permisos, auditoría inmutable, configuración,
  organizaciones, consentimientos, solicitudes, notificaciones, banners y artículos). RLS en todas las tablas.
- **Acceso a datos**: SQL parametrizado + RLS (`src/server/db`). Producción: Postgres de Supabase. Desarrollo: PGlite con las mismas migraciones.
- **Autenticación**: Supabase Auth (registro con consentimiento, ingreso, recuperación, MFA TOTP obligatoria para personal).
  En desarrollo sin Supabase: `/ingresar` ofrece usuarios demo por rol.
- **Panel `/admin`**: inicio con indicadores reales, solicitudes, instituciones (validación → rol comprador institucional),
  usuarios y roles, banners, artículos (marketing redacta, regente/admin publica), configuración del sitio, auditoría,
  buscador global, notificaciones, exportación CSV y seguridad de la cuenta.
- **Sitio conectado**: formulario de contacto guarda solicitudes; datos de contacto, redes, video y catálogo PDF se editan
  desde el panel; banners en el inicio; artículos en `/recursos`.
- **Mi cuenta**: datos personales, preferencias de comunicación y solicitud de acceso institucional.
- Guía de conexión: `docs/SUPABASE.md`.

Comandos útiles:
```bash
npm run db:reset        # borra la base local de desarrollo (se recrea al iniciar)
npm run db:permissions  # regenera la migración de permisos desde src/domain/rbac.ts
```

## Tienda (vista previa)
- `/catalogo` (búsqueda, categorías, orden, paginación), `/producto/[slug]`, `/carrito`.
- En `npm run dev` se cargan **24 productos DEMO** (genéricos, sin marcas ni medicamentos). Con `APP_ENV=production` nunca aparecen.
- El carrito guarda en el navegador solo IDs y cantidades; precio y stock se recalculan en el servidor (`src/server/cart/pricing.ts`).
- "Ir a pagar" queda deshabilitado hasta integrar Wompi (Fase 5).

## Decisiones clave
- **Logo**: se usan los SVG originales sin redibujar ni recolorear. `maxifarma-logo.svg` es una copia del original con el
  margen transparente recortado (solo cambia el `viewBox`). Sobre fondo navy se presenta sobre placa blanca.
- **Colores exactos del SVG**: `#202656` y `#F04F52`. El rojo no se usa en texto pequeño (contraste 3.6:1).
- **Sin datos inventados**: sin cifras, testimonios, alianzas, horarios, redes, video o PDF. Los espacios existen y muestran
  estado pendiente; se activan al completar `src/config/site.ts` (en Fase 2, desde `/admin`).
- **Modo institucional por defecto**: `FEATURE_PUBLIC_COMMERCE=false`. Sin habilitación verificada no hay venta pública.
- **Formularios**: validación Zod en servidor, honeypot + tiempo mínimo, rate limit por IP. Si no hay proveedor de correo
  configurado, no se finge el envío: el mensaje queda redactado para WhatsApp o correo.
- **SEO**: metadata por página, canonical, sitemap (solo rutas institucionales), breadcrumbs JSON-LD, Organization JSON-LD.
  Indexación bloqueada hasta `NEXT_PUBLIC_ALLOW_INDEXING=true`.
- **Seguridad**: CSP, HSTS, X-Frame-Options, nosniff, Permissions-Policy (`next.config.ts`).
- **Movimiento**: CSS + IntersectionObserver (sin librería de animación); respeta `prefers-reduced-motion`.

Ver `docs/CHECKLIST-PRODUCCION.md` para pendientes antes de publicar.
