# Ecosistema MAXAR Holding Group

| Ruta | Sitio | Identidad |
|---|---|---|
| `/` | MAXAR Holding Group (portal corporativo) | Navy `#0F2040`, azul `#337FAF`, rojo `#DE3226` (del sitio maxarholding.com) · Sora + Inter (elegidas por el cliente) |
| `/maxifarma/*` | MAXIFARMA (desarrollo existente, conservado) | Azul `#202656`, rojo `#F04F52` · Manrope |
| `/dym/*` | D&M Dotaciones Médicas y Suministros S.A.S. | Petróleo `#0C3B54`, celeste `#1E9CD7`, lima `#8FBE3F` (exactos del brochure) · Barlow / Barlow Condensed |
| `/admin` | Panel del grupo (solicitudes de las tres marcas) | — |

- **Datos centralizados:** `src/config/group.ts` (grupo y empresas), `src/config/dym.ts` (contenido D&M), `src/config/site.ts` + `content.ts` (MAXIFARMA).
- **Nueva empresa:** agregar un objeto en `companies` y crear `src/app/<slug>/`. Portal, selector, pie y sitemap la incluyen solos.
- **Rutas antiguas** de MAXIFARMA en la raíz (`/catalogo`, `/contacto`, …) redirigen con 308 a `/maxifarma/...`.
- **Solicitudes:** todas van a `contact_requests` con la columna `brand` (`maxar`, `maxifarma`, `dym`). Las cotizaciones de D&M guardan líneas, referencias, cantidades y fecha requerida en `details`. Migración `20261129000100_ecosystem_leads.sql`.

## Atención, cumplimiento y accesibilidad
- **PQRS** (`/pqrs?empresa=maxifarma|dym|maxar`) y **línea ética** (`/linea-etica`) únicas para el grupo, enlazadas desde el pie y los canales de atención de las tres marcas. La antigua `/maxifarma/legal/pqr` redirige a `/pqrs?empresa=maxifarma`.
  - Se guardan en `contact_requests` con `type` `pqrs` o `etica` y entregan número de radicado.
  - Los reportes éticos pueden ser **anónimos** y solo los ven los roles con el permiso `etica.gestionar` (superadministrador y administrador). La notificación no incluye el contenido del reporte.
  - Si la base de datos no está disponible, la PQRS ofrece WhatsApp o correo; la línea ética **no** ofrece canales alternos, para no exponer al denunciante.
  - Panel: `/admin/solicitudes?tipo=pqrs` o `?tipo=etica`.
- **Inspección, vigilancia y control:** bloque en el pie de MAXIFARMA y D&M con la Superintendencia Nacional de Salud y la Secretaría de Salud del Huila (`supervision` en `src/config/group.ts`; verificar los datos periódicamente).
- **WhatsApp por servicio:** el botón flotante abre un menú con el motivo y un mensaje contextual (`whatsappServices` de cada empresa). En el portal MAXAR, el menú permite elegir la empresa.
- **Tamaño de texto:** control A− / A / A+ en la barra del grupo (MAXIFARMA y D&M), la cabecera y el pie de MAXAR. Se recuerda en el navegador del visitante y se aplica antes del primer pintado.
- **Noticias y responsabilidad social:** cada artículo del panel tiene una **marca** (`blog_posts.brand`). MAXIFARMA se publica en `/maxifarma/recursos`; el grupo y D&M, en `/noticias`. Se añadió la categoría «Responsabilidad social». Migración `20261129000200_pqrs_etica_noticias.sql`.
- **Desarrollo local:** la migración de permisos se regeneró; ejecute `npm run db:reset` antes de `npm run dev`.

## Fuentes y decisiones
- **D&M:** «Brochure DyM FINAL 6.pdf» (vigencia ago. 2026). Logo, 9 logos de clientes y portafolio PDF extraídos del documento original, sin modificar.
- **Logos de clientes:** se usan los 9 logotipos auténticos del brochure. Para *Hospital Local Municipal de Hobo*, *E.S.E. Nuestra Señora del Carmen* y *E.S.E. San Francisco de Asís* el brochure solo trae iniciales en un círculo (HH, NC, SF): se muestra el nombre, no ese monograma.
- **Marcas y certificaciones** (EPA, FDA, OHSAS) con las aclaraciones textuales del brochure.
- **MAXAR:** logotipo oficial, colores, tipografías, textos (propósito, valores, responsabilidad social, indicadores: 2 empresas · 2016 · cobertura nacional · Neiva), correo, horario y fotografías del equipo y video institucional tomados de `maxarholding.com` (29-nov-2026).

## Diferencias documentadas (brochure vs. alcance)
- El brochure agrupa en «Líneas de productos» *Insumos y dispositivos médicos* como una sola línea (L1) y numera 4 líneas; sus páginas internas tratan insumos y dispositivos por separado. El sitio presenta **5 categorías** (alcance solicitado), con el contenido de cada página del brochure.
- *Equipos biomédicos* solo aparece en una línea del brochure («Comercialización, mantenimiento y calibración»): el sitio no amplía esa información.

## Pendiente para producción
1. **Diferencias con el sitio actual (MAXIFARMA):** maxarholding.com lista para MAXIFARMA los teléfonos 305 397 9307 · 311 820 2851 · 301 119 1995 y el correo maxifarmainc@gmail.com (como correo del grupo); el brochure de MAXIFARMA indica 305 397 9307 · 314 206 1726 y grupofarmaceuticogfic@gmail.com. Se conservaron los del brochure: confirmar cuáles son vigentes.
2. **D&M:** el sitio actual menciona «Dotaciones hospitalarias» como servicio; no está en el brochure, que se priorizó.
3. Confirmar qué líneas tienen **WhatsApp** y si cada servicio del menú (información, cotización, dispensación, posventa…) tiene una línea propia; hoy todos usan la primera línea de cada empresa.
4. Autorización de las instituciones para mostrar sus logos (el brochure los presenta como respaldo comercial).
5. Políticas de tratamiento de datos definitivas (hoy son estructuras base, `noindex`).
6. Dominio `maxarholding.com` apuntando a Vercel; `NEXT_PUBLIC_SITE_URL=https://maxarholding.com`.
7. Supabase (ver `docs/SUPABASE.md`) para que los formularios guarden en producción; sin él, los formularios entregan el mensaje redactado por WhatsApp/correo (no simulan envíos).
8. Designar a la persona responsable de atender la **línea ética** y los tiempos de respuesta de las **PQRS** (por norma, 15 días hábiles para peticiones).
