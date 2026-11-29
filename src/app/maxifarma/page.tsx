import type { Metadata } from "next";
import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  ArrowUpRight,
  Baby,
  Bandage,
  BadgeCheck,
  Building2,
  FileText,
  Headset,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PlayCircle,
  ShieldCheck,
  ShieldPlus,
  Sparkles,
  Stethoscope,
  Truck,
} from "lucide-react";
import { site, formatPhone } from "@/config/site";
import { solutions, specialties, timeline } from "@/config/content";
import { mailtoUrl, telUrl, whatsappUrl, mapsLinkUrl } from "@/lib/links";
import { operatingMode } from "@/config/flags";
import { getSiteSettings, settingsAddress } from "@/server/settings";
import { getLiveBanners, getPublishedPosts, POST_CATEGORIES } from "@/server/content";
import { getCategories, getFeaturedProducts, isDemoCatalog, onlinePurchaseEnabled } from "@/server/catalog/repository";
import type { CategoryIcon } from "@/domain/catalog/types";
import { ButtonLink } from "@/components/ui/button";
import { Card, Notice } from "@/components/ui/card";
import { Container, Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { ProductCard } from "@/components/shop/product-card";
import { HeroCarousel, type HeroSlide } from "@/components/sections/hero-carousel";

export const metadata: Metadata = {
  title: { absolute: `${site.legalName} — Productos de salud y soluciones farmacéuticas` },
  description: `${site.description} Atención institucional desde ${site.contact.address.city}, ${site.contact.address.region}.`,
  alternates: { canonical: "/maxifarma" },
};

/** Diapositivas institucionales por defecto (sin promociones inventadas). Se reemplazan por los banners publicados en /admin. */
const defaultSlides: HeroSlide[] = [
  {
    id: "d1",
    eyebrow: `Tecnologías de la salud · Desde ${site.foundedYear}`,
    title: "Soluciones farmacéuticas que conectan calidad, oportunidad y confianza.",
    body: site.description,
    ctaLabel: "Ver productos",
    ctaHref: "/maxifarma/catalogo",
  },
  {
    id: "d2",
    eyebrow: "Instituciones",
    title: "Atención dedicada para IPS, clínicas y compradores corporativos.",
    body: "Registre su institución, reciba un asesor asignado y gestione sus cotizaciones.",
    ctaLabel: "Compras institucionales",
    ctaHref: "/maxifarma/instituciones",
  },
  {
    id: "d3",
    eyebrow: "Distribución",
    title: "Logística farmacéutica con alcance nacional.",
    body: "Control por lote y vencimiento, y condiciones de conservación en cada despacho.",
    ctaLabel: "Conoce nuestras soluciones",
    ctaHref: "/maxifarma/soluciones",
  },
];

/* ───────────── Barra de anuncio (banner publicado) ───────────── */
async function AnnouncementBar() {
  const [b] = await getLiveBanners("inicio_anuncio");
  if (!b) return null;
  return (
    <aside aria-label="Anuncio" className="border-b border-line bg-ice">
      <Container className="flex flex-col items-start gap-1 py-2.5 text-sm sm:flex-row sm:items-center sm:justify-center sm:gap-3">
        <p>
          <span className="font-semibold text-navy">{b.title}</span>
          {b.body && <span className="text-muted"> — {b.body}</span>}
        </p>
        {b.cta_label && b.cta_href && (
          <Link href={b.cta_href} className="inline-flex items-center gap-1 font-semibold text-navy underline-offset-4 hover:underline">
            {b.cta_label} <ArrowRight aria-hidden className="h-3.5 w-3.5" />
          </Link>
        )}
      </Container>
    </aside>
  );
}

/* ───────────── 1. Hero: carrusel + accesos ───────────── */
async function Hero() {
  const [banners, settings] = await Promise.all([getLiveBanners("inicio_destacado"), getSiteSettings()]);
  const slides: HeroSlide[] = banners.length
    ? banners.map((b) => ({ id: b.id, title: b.title, body: b.body, ctaLabel: b.cta_label, ctaHref: b.cta_href }))
    : defaultSlides;
  return (
    <Container className="pt-6 lg:pt-8">
      <div className="grid gap-4 lg:grid-cols-[1fr_20rem]">
        <HeroCarousel slides={slides} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <Link href="/maxifarma/instituciones" className="group flex flex-col justify-between rounded-xl border border-line bg-ice p-6 transition-shadow hover:shadow-[var(--shadow-card)]">
            <Building2 aria-hidden className="h-7 w-7 text-navy" strokeWidth={1.5} />
            <div className="mt-6">
              <p className="text-lg font-bold text-navy">Compras institucionales</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">IPS, clínicas y empresas: condiciones comerciales y asesor asignado.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                Solicitar acceso <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
          <a
            href={whatsappUrl("Hola MAXIFARMA, quisiera consultar la disponibilidad de un producto.", settings.contact.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-xl border border-line bg-white p-6 transition-shadow hover:shadow-[var(--shadow-card)]"
          >
            <Headset aria-hidden className="h-7 w-7 text-navy" strokeWidth={1.5} />
            <div className="mt-6">
              <p className="text-lg font-bold text-navy">¿No encuentras un producto?</p>
              <p className="mt-1 text-sm leading-relaxed text-muted">Consulta disponibilidad con un asesor por WhatsApp.</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy">
                Escribir ahora <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </a>
        </div>
      </div>
    </Container>
  );
}

/* ───────────── 2. Beneficios ───────────── */
const benefits = [
  { icon: Truck, title: "Distribución nacional", text: "Capacidad logística en todo el país" },
  { icon: ShieldCheck, title: "Productos verificados", text: "Revisión de dirección técnica" },
  { icon: MessageCircle, title: "Atención por WhatsApp", text: "Asesoría de venta y posventa" },
  { icon: Building2, title: "Canal institucional", text: "Cotizaciones y asesor asignado" },
];

function Benefits() {
  return (
    <Container className="py-8">
      <ul className="grid grid-cols-2 divide-line rounded-xl border border-line bg-white lg:grid-cols-4 lg:divide-x">
        {benefits.map((b) => (
          <li key={b.title} className="flex items-center gap-3 p-4 sm:p-5">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ice text-navy">
              <b.icon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold text-ink">{b.title}</span>
              <span className="block text-xs leading-snug text-muted">{b.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </Container>
  );
}

/* ───────────── 3. Compra por categoría ───────────── */
const catIcons: Record<CategoryIcon, typeof Stethoscope> = { Stethoscope, Bandage, Sparkles, ShieldPlus, Accessibility, Baby };

function Categories() {
  const cats = getCategories();
  if (cats.length === 0) return null;
  return (
    <Container className="py-8">
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-2xl font-bold tracking-tight text-navy">Compra por categoría</h2>
        <Link href="/maxifarma/catalogo" className="hidden text-sm font-semibold text-navy hover:underline sm:inline">
          Ver todo el catálogo
        </Link>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {cats.map((c, i) => {
          const I = catIcons[c.icon];
          return (
            <Reveal as="li" key={c.slug} delay={i * 50}>
              <Link
                href={`/maxifarma/catalogo?categoria=${c.slug}`}
                className="group flex h-full flex-col items-center gap-3 rounded-xl border border-line bg-white px-3 py-6 text-center transition-all hover:-translate-y-0.5 hover:border-navy/30 hover:shadow-[var(--shadow-card)]"
              >
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-ice text-navy transition-colors group-hover:bg-navy group-hover:text-white">
                  <I aria-hidden className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <span className="text-sm font-semibold leading-snug text-ink">{c.name}</span>
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </Container>
  );
}

/* ───────────── 4. Productos destacados ───────────── */
function FeaturedProducts() {
  const products = getFeaturedProducts(8);
  if (products.length === 0) return null;
  const cats = new Map(getCategories().map((c) => [c.slug, c]));
  const purchasable = onlinePurchaseEnabled();
  return (
    <Container className="py-8">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-navy">Productos destacados</h2>
          {isDemoCatalog() && <p className="mt-1 text-sm text-muted">Vista previa con productos de demostración.</p>}
        </div>
        <Link href="/maxifarma/catalogo" className="inline-flex items-center gap-1 text-sm font-semibold text-navy hover:underline">
          Ver todos <ArrowRight aria-hidden className="h-4 w-4" />
        </Link>
      </div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <Reveal as="li" key={p.id} delay={(i % 4) * 60}>
            <ProductCard product={p} category={cats.get(p.categorySlug)} purchasable={purchasable} />
          </Reveal>
        ))}
      </ul>
    </Container>
  );
}

/* ───────────── 5. Instituciones y soluciones ───────────── */
function Institutions() {
  return (
    <Section tone="ice" labelledBy="inst-title" className="mt-10">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading
            id="inst-title"
            eyebrow="Para instituciones"
            title="Un aliado farmacéutico para el sector salud."
            intro="Comercializamos, distribuimos y dispensamos medicamentos de alto costo, genéricos y de marca, con atención humanizada, oportuna y de calidad."
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/maxifarma/instituciones">
              Portal institucional <ArrowRight aria-hidden className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/maxifarma/cotizar" variant="secondary">
              Solicitar cotización
            </ButtonLink>
          </div>
        </Reveal>
        <ul className="grid gap-3 sm:grid-cols-2">
          {solutions.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 2) * 60}>
              <Link href={`/maxifarma/soluciones/${s.slug}`} className="group flex h-full items-start gap-4 rounded-lg border border-line bg-white p-5 transition-shadow hover:shadow-[var(--shadow-card)]">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ice text-navy group-hover:bg-navy group-hover:text-white">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-bold text-navy">{s.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-muted">{s.summary}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/* ───────────── 6. Especialidades ───────────── */
function Specialties() {
  return (
    <Section labelledBy="spec-title">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading id="spec-title" eyebrow="Especialidades" title="Áreas terapéuticas que atendemos." />
        <p className="max-w-md text-sm text-muted">Información institucional. La indicación y prescripción corresponden al profesional de la salud.</p>
      </div>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {specialties.map((s) => (
          <li key={s.slug}>
            <Link href={`/maxifarma/especialidades/${s.slug}`} className="group flex items-center gap-4 rounded-lg border border-line bg-white px-5 py-4 transition-colors hover:border-navy hover:bg-ice">
              <Icon name={s.icon} className="h-6 w-6 text-navy" />
              <span className="font-semibold text-ink">{s.title}</span>
              <ArrowUpRight aria-hidden className="ml-auto h-4 w-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-navy" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}

/* ───────────── 7. Trayectoria ───────────── */
function About() {
  return (
    <Section tone="navy" labelledBy="about-title">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <SectionHeading id="about-title" dark eyebrow="Nosotros" title={`Desde ${site.foundedYear}, construyendo confianza.`} />
          <ButtonLink href="/maxifarma/nosotros" variant="outline-light" className="mt-8">
            Conozca nuestra historia <ArrowRight aria-hidden className="h-4 w-4" />
          </ButtonLink>
        </div>
        <ol className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-4">
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 80} className="bg-navy-deep p-6">
              <p className="text-3xl font-bold">{t.year}</p>
              <p className="mt-2 text-sm font-semibold text-white">{t.title}</p>
              <p className="mt-1 text-sm leading-snug text-white/65">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/* ───────────── 8. Recursos + video + catálogo PDF ───────────── */
async function Resources() {
  const [posts, { assets }] = await Promise.all([getPublishedPosts(["maxifarma"]), getSiteSettings()]);
  const latest = posts.slice(0, 2);
  return (
    <Section labelledBy="res-title">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading id="res-title" eyebrow="Recursos" title="Noticias y contenido educativo." />
        <Link href="/maxifarma/recursos" className="hidden text-sm font-semibold text-navy hover:underline sm:inline">
          Ver todos
        </Link>
      </div>
      <div className="mt-10 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        {assets.institutionalVideoUrl ? (
          <div className="aspect-video overflow-hidden rounded-xl bg-navy-deep">
            <video src={assets.institutionalVideoUrl} controls preload="none" className="h-full w-full" />
          </div>
        ) : (
          <figure className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-navy/25 bg-ice text-center">
            <PlayCircle aria-hidden className="h-12 w-12 text-navy/40" strokeWidth={1.25} />
            <figcaption className="mt-3 px-6">
              <span className="block font-semibold text-navy">Video institucional</span>
              <span className="mt-1 block text-sm text-muted">Espacio reservado: se publicará cuando MAXIFARMA lo entregue.</span>
            </figcaption>
          </figure>
        )}
        <div className="flex flex-col gap-4">
          {latest.length > 0 ? (
            latest.map((p) => (
              <Link key={p.slug} href={`/maxifarma/recursos/${p.slug}`} className="group rounded-xl border border-line bg-white p-5 transition-shadow hover:shadow-[var(--shadow-card)]">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{POST_CATEGORIES[p.category] ?? p.category}</p>
                <p className="mt-2 font-bold leading-snug text-navy group-hover:underline">{p.title}</p>
                {p.excerpt && <p className="mt-1 line-clamp-2 text-sm text-muted">{p.excerpt}</p>}
              </Link>
            ))
          ) : (
            <div className="rounded-xl border border-dashed border-navy/20 bg-white p-5 text-sm text-muted">Las primeras publicaciones aparecerán aquí cuando sean aprobadas.</div>
          )}
          <div className="mt-auto rounded-xl border border-line bg-ice p-5">
            <p className="flex items-center gap-2 font-bold text-navy">
              <FileText aria-hidden className="h-5 w-5" /> Catálogo institucional
            </p>
            <p className="mt-1 text-sm text-muted">Portafolio para compras institucionales.</p>
            {assets.catalogPdfUrl ? (
              <ButtonLink href={assets.catalogPdfUrl} external size="sm" className="mt-4">
                Descargar PDF{assets.catalogPdfVersion ? ` v${assets.catalogPdfVersion}` : ""}
              </ButtonLink>
            ) : (
              <ButtonLink href="/maxifarma/cotizar?tipo=catalogo" size="sm" variant="secondary" className="mt-4">
                Solicitar catálogo
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ───────────── 9. Contacto ───────────── */
async function Contact() {
  const { contact: c } = await getSiteSettings();
  const address = settingsAddress(c);
  const items = [
    { icon: Phone, label: "Teléfonos", lines: c.phones.map((p) => ({ text: formatPhone(p), href: telUrl(p) })) },
    { icon: Mail, label: "Correos", lines: c.emails.map((e) => ({ text: e, href: mailtoUrl(e) })) },
    { icon: MapPin, label: "Dirección", lines: [{ text: address, href: mapsLinkUrl(address), external: true }] },
  ];
  return (
    <Section tone="ice" labelledBy="contact-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading id="contact-title" eyebrow="Contacto" title="Estamos para atenderte." intro="Escríbenos por WhatsApp, llámanos o envíanos un mensaje." />
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={whatsappUrl("Hola MAXIFARMA, quisiera recibir información.", c.whatsapp)} external className="bg-[#1f7a4d] hover:bg-[#186640]">
              <MessageCircle aria-hidden className="h-5 w-5" /> Escribir por WhatsApp
            </ButtonLink>
            <ButtonLink href="/maxifarma/contacto" variant="secondary">
              Formulario de contacto
            </ButtonLink>
          </div>
        </div>
        <ul className="grid min-w-0 grid-cols-1 gap-3">
          {items.map((it) => (
            <li key={it.label}>
              <Card className="flex gap-5 p-5 sm:p-5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy text-white">
                  <it.icon aria-hidden className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">{it.label}</p>
                  {it.lines.map((l) => (
                    <a
                      key={l.text}
                      href={l.href}
                      {...("external" in l ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-0.5 block font-semibold text-navy [overflow-wrap:anywhere] hover:underline"
                    >
                      {l.text}
                    </a>
                  ))}
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <Hero />
      <Benefits />
      <Categories />
      <FeaturedProducts />
      <Institutions />
      <Specialties />
      <About />
      <Resources />
      <Contact />
      {operatingMode() === "institucional" && (
        <Container className="pb-4 pt-10">
          <Notice title="Información regulatoria" icon={<BadgeCheck className="h-5 w-5" />}>
            La venta de medicamentos a través de este sitio está sujeta a la verificación de la habilitación sanitaria correspondiente. Los
            productos de venta bajo fórmula médica no se promocionan ni se venden sin validación profesional.
          </Notice>
        </Container>
      )}
    </>
  );
}
