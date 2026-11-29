# Ecosistema MAXAR Holding Group

| Ruta | Sitio | Identidad |
|---|---|---|
| `/` | MAXAR Holding Group (portal corporativo) | Tinta `#0E1726`, marfil `#F6F3EE`, bronce `#A9824C` · Fraunces + Manrope (**provisional**) |
| `/maxifarma/*` | MAXIFARMA (desarrollo existente, conservado) | Azul `#202656`, rojo `#F04F52` · Manrope |
| `/dym/*` | D&M Dotaciones Médicas y Suministros S.A.S. | Petróleo `#0C3B54`, celeste `#1E9CD7`, lima `#8FBE3F` (exactos del brochure) · Barlow / Barlow Condensed |
| `/admin` | Panel del grupo (solicitudes de las tres marcas) | — |

- **Datos centralizados:** `src/config/group.ts` (grupo y empresas), `src/config/dym.ts` (contenido D&M), `src/config/site.ts` + `content.ts` (MAXIFARMA).
- **Nueva empresa:** agregar un objeto en `companies` y crear `src/app/<slug>/`. Portal, selector, pie y sitemap la incluyen solos.
- **Rutas antiguas** de MAXIFARMA en la raíz (`/catalogo`, `/contacto`, …) redirigen con 308 a `/maxifarma/...`.
- **Solicitudes:** todas van a `contact_requests` con la columna `brand` (`maxar`, `maxifarma`, `dym`). Las cotizaciones de D&M guardan líneas, referencias, cantidades y fecha requerida en `details`. Migración `20261129000100_ecosystem_leads.sql`.

## Fuentes y decisiones
- **D&M:** «Brochure DyM FINAL 6.pdf» (vigencia ago. 2026). Logo, 9 logos de clientes y portafolio PDF extraídos del documento original, sin modificar.
- **Logos de clientes:** se usan los 9 logotipos auténticos del brochure. Para *Hospital Local Municipal de Hobo*, *E.S.E. Nuestra Señora del Carmen* y *E.S.E. San Francisco de Asís* el brochure solo trae iniciales en un círculo (HH, NC, SF): se muestra el nombre, no ese monograma.
- **Marcas y certificaciones** (EPA, FDA, OHSAS) con las aclaraciones textuales del brochure.
- **MAXAR:** `maxarholding.com` no fue accesible desde el entorno de desarrollo; se usaron los conceptos entregados por el cliente («Construimos empresas que transforman vidas» / «Innovamos. Crecemos. Transformamos.»). Indicadores solo con fuente verificable (2 empresas · 2016 · 12 instituciones · 5 líneas).

## Diferencias documentadas (brochure vs. alcance)
- El brochure agrupa en «Líneas de productos» *Insumos y dispositivos médicos* como una sola línea (L1) y numera 4 líneas; sus páginas internas tratan insumos y dispositivos por separado. El sitio presenta **5 categorías** (alcance solicitado), con el contenido de cada página del brochure.
- *Equipos biomédicos* solo aparece en una línea del brochure («Comercialización, mantenimiento y calibración»): el sitio no amplía esa información.

## Pendiente para producción
1. **MAXAR:** logotipo oficial, colores de marca, textos institucionales del sitio actual, fotografías y datos de contacto propios del holding. (La marca tipográfica actual es provisional: `src/components/maxar/wordmark.tsx`.)
2. **Fotografías reales autorizadas** de las tres empresas (el brochure de D&M no contiene fotografías). Campo `photo` en `src/config/group.ts`.
3. Confirmar qué líneas tienen **WhatsApp** (se usó la primera línea de cada empresa).
4. Autorización de las instituciones para mostrar sus logos (el brochure los presenta como respaldo comercial).
5. Políticas de tratamiento de datos definitivas (hoy son estructuras base, `noindex`).
6. Dominio `maxarholding.com` apuntando a Vercel; `NEXT_PUBLIC_SITE_URL=https://maxarholding.com`.
7. Supabase (ver `docs/SUPABASE.md`) para que los formularios guarden en producción; sin él, los formularios entregan el mensaje redactado por WhatsApp/correo (no simulan envíos).
