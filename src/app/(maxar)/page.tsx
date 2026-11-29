import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { companies, companyAddress, holding, type Company } from "@/config/group";
import { timeline, values as maxifarmaValues } from "@/config/content";
import { formatPhone } from "@/config/site";
import { mailtoUrl, mapsLinkUrl, telUrl, whatsappUrl } from "@/lib/links";
import { Reveal } from "@/components/ui/reveal";
import { MaxarContactForm } from "@/components/ecosystem/maxar-contact-form";

export const metadata: Metadata = {
  title: { absolute: `${holding.name} — ${holding.claim}` },
  description: holding.intro,
};

const dymValues = ["Trabajo en equipo", "Integralidad", "Honestidad", "Servicio"];

/** Indicadores verificables en las fuentes del grupo (con su fuente). */
const indicators = [
  { value: "2", label: "Empresas especializadas en el sector salud", source: "MAXIFARMA y D&M" },
  { value: "2016", label: "Inicio de operaciones de MAXIFARMA", source: "Brochure MAXIFARMA" },
  { value: "12", label: "Instituciones de salud en la red de clientes de D&M", source: "Portafolio D&M 2026" },
  { value: "5", label: "Líneas de portafolio de D&M", source: "Portafolio D&M 2026" },
];

const capabilities: { label: string; by: Company["slug"][] }[] = [
  { label: "Medicamentos de alto costo", by: ["maxifarma", "dym"] },
  { label: "Medicamentos genéricos y de marca", by: ["maxifarma", "dym"] },
  { label: "Distribución y logística", by: ["maxifarma", "dym"] },
  { label: "Dispensación", by: ["maxifarma"] },
  { label: "Insumos médico-quirúrgicos", by: ["dym"] },
  { label: "Dispositivos médicos", by: ["dym"] },
  { label: "Limpieza y desinfección hospitalaria", by: ["dym"] },
  { label: "Equipos biomédicos: venta, mantenimiento y calibración", by: ["dym"] },
];

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] ${light ? "text-mx-bronze" : "text-mx-bronze-ink"}`}>
      <span aria-hidden className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-mx-ink text-mx-ivory">
      <div aria-hidden className="mx-lines absolute inset-0" />
      <div aria-hidden className="absolute -right-40 top-1/3 h-[38rem] w-[38rem] rounded-full border border-mx-ivory/[0.07]" />
      <div aria-hidden className="absolute -right-16 top-[45%] h-[24rem] w-[24rem] rounded-full border border-mx-bronze/25" />
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-14 pt-32 sm:px-8 lg:pb-20">
        <div className="max-w-5xl motion-safe:animate-fade-up">
          <Eyebrow light>Grupo empresarial del sector salud · {holding.hq.city}, {holding.hq.region}</Eyebrow>
          <h1 className="mt-8 font-[family-name:var(--font-display-maxar)] text-[2.9rem] font-normal leading-[1.02] tracking-[-0.02em] sm:text-7xl lg:text-[6.25rem]">
            Construimos empresas que <em className="font-normal italic text-mx-bronze">transforman</em> vidas.
          </h1>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-lg tracking-wide text-mx-ivory/75 sm:text-xl">
            <span>Innovamos.</span>
            <span>Crecemos.</span>
            <span>Transformamos.</span>
          </p>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-md bg-mx-ivory/10 sm:grid-cols-2 lg:mt-20">
          {companies.map((c) => (
            <Link key={c.slug} href={c.href} className="group flex items-center justify-between gap-6 bg-mx-ink-2/80 px-6 py-5 backdrop-blur transition-colors hover:bg-mx-ink-2">
              <span>
                <span className="block text-xs font-semibold uppercase tracking-[0.28em] text-mx-ivory/50">{c.unit}</span>
                <span className="mt-1 block text-lg font-semibold">{c.shortName}</span>
                <span className="block text-sm text-mx-ivory/60">{c.lines.slice(0, 3).join(" · ")}</span>
              </span>
              <span aria-hidden className="text-2xl text-mx-bronze transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── El grupo + indicadores ───────── */
function Group() {
  return (
    <section id="grupo" aria-labelledby="grupo-t" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        <Reveal>
          <Eyebrow>El grupo</Eyebrow>
          <h2 id="grupo-t" className="mt-6 font-[family-name:var(--font-display-maxar)] text-4xl leading-[1.08] text-mx-ink sm:text-5xl">
            Una matriz, dos compañías especializadas.
          </h2>
        </Reveal>
        <Reveal delay={100}>
          <p className="text-xl leading-relaxed text-mx-text/85">{holding.intro}</p>
          <p className="mt-6 leading-relaxed text-mx-muted">
            Cada empresa conserva su identidad, su equipo y su especialidad. El grupo aporta dirección, visión de largo plazo y la articulación que permite
            atender mejor a las instituciones del sector salud.
          </p>
        </Reveal>
      </div>
      <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 border-t border-mx-ink/15 lg:grid-cols-4">
          {indicators.map((k, i) => (
            <Reveal key={k.label} delay={i * 80} className="border-b border-mx-ink/15 py-8 pr-6 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
              <dt className="sr-only">{k.label}</dt>
              <dd>
                <span className="block font-[family-name:var(--font-display-maxar)] text-5xl text-mx-ink lg:text-6xl">{k.value}</span>
                <span className="mt-3 block text-sm leading-snug text-mx-text">{k.label}</span>
                <span className="mt-2 block text-[0.6875rem] uppercase tracking-[0.2em] text-mx-muted">Fuente: {k.source}</span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ───────── Nuestras empresas (protagonista) ───────── */
function CompanyPanel({ c, index }: { c: Company; index: number }) {
  const dark = c.logo.onDark;
  return (
    <Reveal delay={index * 120} className="h-full">
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-md ${dark ? "on-dark text-white" : "text-[#182238]"}`}
        style={{ background: dark ? c.colors.primary : "#FFFFFF" }}
      >
        <div
          aria-hidden
          className={`relative flex h-64 items-center justify-center overflow-hidden sm:h-72 ${dark ? "dym-stripes" : ""}`}
          style={dark ? undefined : { background: c.colors.surface }}
        >
          {!dark && (
            <svg viewBox="0 0 600 120" className="absolute inset-x-0 top-1/2 h-24 w-full -translate-y-1/2" preserveAspectRatio="none" fill="none">
              <path d="M0 70 H230 L255 34 L288 92 L322 18 L355 70 H600" stroke={c.colors.accent} strokeOpacity="0.5" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          <div className={`relative transition-transform duration-700 ease-out group-hover:scale-[1.04] ${dark ? "" : "rounded-md bg-white p-6 shadow-[0_20px_40px_-24px_rgb(23_32_64/0.45)]"}`}>
            <Image src={c.logo.src} alt="" width={c.logo.width} height={c.logo.height} unoptimized className={dark ? "h-24 w-auto sm:h-28" : "h-28 w-auto sm:h-32"} />
          </div>
        </div>
        <div className="flex flex-1 flex-col p-8 sm:p-10">
          <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${dark ? "text-white/60" : "text-[#5b687d]"}`}>{c.unit}</p>
          <h3 className="mt-3 text-3xl font-bold tracking-tight">{c.legalName}</h3>
          <p className={`mt-2 text-lg italic ${dark ? "text-white/85" : "text-[#202656]"}`}>«{c.tagline}»</p>
          <p className={`mt-5 leading-relaxed ${dark ? "text-white/75" : "text-[#5b687d]"}`}>{c.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {c.lines.map((l) => (
              <li key={l} className={`rounded px-2.5 py-1 text-xs font-semibold ${dark ? "bg-white/10 text-white" : "bg-[#eef2f7] text-[#202656]"}`}>
                {l}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
            <Link
              href={c.href}
              className="inline-flex h-12 items-center gap-2 rounded px-6 font-semibold transition-transform active:scale-[0.98]"
              style={{ background: dark ? c.colors.accent : c.colors.primary, color: dark ? c.colors.primary : "#fff" }}
            >
              Visitar {c.shortName} <span aria-hidden>→</span>
            </Link>
            <a
              href={whatsappUrl(`Hola ${c.shortName}, los contacto desde el portal de MAXAR Holding Group.`, c.contact.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-12 items-center gap-2 rounded px-4 text-sm font-semibold ${dark ? "text-white/85 hover:bg-white/10" : "text-[#202656] hover:bg-[#eef2f7]"}`}
            >
              <MessageCircle aria-hidden className="h-4 w-4" /> WhatsApp
            </a>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Companies() {
  return (
    <section id="empresas" aria-labelledby="empresas-t" className="scroll-mt-20 bg-mx-stone/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Eyebrow>Nuestras empresas</Eyebrow>
            <h2 id="empresas-t" className="mt-6 max-w-2xl font-[family-name:var(--font-display-maxar)] text-4xl leading-[1.08] text-mx-ink sm:text-5xl">
              Compañías con identidad propia y un mismo propósito.
            </h2>
          </Reveal>
          <p className="max-w-sm text-mx-muted">Conozca la oferta de cada empresa e ingrese a su sitio para cotizar o contactar a su equipo.</p>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {companies.map((c, i) => (
            <CompanyPanel key={c.slug} c={c} index={i} />
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-mx-muted">Capacidades del grupo</h3>
          <ul className="mt-6 divide-y divide-mx-ink/10 border-y border-mx-ink/10">
            {capabilities.map((cap) => (
              <li key={cap.label} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-lg text-mx-ink">{cap.label}</span>
                <span className="flex gap-2">
                  {cap.by.map((s) => {
                    const c = companies.find((x) => x.slug === s)!;
                    return (
                      <Link key={s} href={c.href} className="rounded px-3 py-1 text-xs font-bold tracking-wide text-white transition-opacity hover:opacity-85" style={{ background: c.colors.primary }}>
                        {c.shortName}
                      </Link>
                    );
                  })}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Propósito y cultura ───────── */
function Purpose() {
  return (
    <section id="proposito" aria-labelledby="proposito-t" className="on-dark scroll-mt-20 bg-mx-ink py-24 text-mx-ivory lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow light>Propósito</Eyebrow>
          <h2 id="proposito-t" className="mt-6 max-w-4xl font-[family-name:var(--font-display-maxar)] text-4xl leading-[1.1] sm:text-6xl">
            {holding.claim}
          </h2>
        </Reveal>
        <ol className="mt-16 grid gap-px overflow-hidden bg-mx-ivory/10 md:grid-cols-3">
          {holding.pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100} className="bg-mx-ink p-8 lg:p-10">
              <span className="font-[family-name:var(--font-display-maxar)] text-sm text-mx-bronze">0{i + 1}</span>
              <h3 className="mt-6 font-[family-name:var(--font-display-maxar)] text-3xl">{p.title}.</h3>
              <p className="mt-4 leading-relaxed text-mx-ivory/70">{p.text}</p>
            </Reveal>
          ))}
        </ol>

        <div className="mt-24 grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow light>Cultura</Eyebrow>
            <h3 className="mt-6 font-[family-name:var(--font-display-maxar)] text-3xl leading-snug sm:text-4xl">Valores que cada empresa vive a su manera.</h3>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2">
            {[
              { name: "MAXIFARMA", items: maxifarmaValues.map((v) => v.title) },
              { name: "D&M", items: dymValues },
            ].map((g, i) => (
              <Reveal key={g.name} delay={i * 100}>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-mx-ivory/50">{g.name}</p>
                <ul className="mt-4 border-t border-mx-ivory/15">
                  {g.items.map((v) => (
                    <li key={v} className="border-b border-mx-ivory/15 py-3 text-xl text-mx-ivory">
                      {v}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── Trayectoria ───────── */
function History() {
  const items = [
    ...timeline.map((t) => ({ year: String(t.year), title: t.title, text: `MAXIFARMA · ${t.text}` })),
    { year: "Hoy", title: "MAXAR Holding Group", text: "Integra a MAXIFARMA y a D&M Dotaciones Médicas y Suministros bajo una misma visión." },
  ];
  return (
    <section id="trayectoria" aria-labelledby="tray-t" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>Trayectoria</Eyebrow>
          <h2 id="tray-t" className="mt-6 max-w-2xl font-[family-name:var(--font-display-maxar)] text-4xl leading-[1.08] text-mx-ink sm:text-5xl">
            Crecimiento construido etapa por etapa.
          </h2>
        </Reveal>
        <ol className="mt-16 grid gap-0 border-t border-mx-ink/15 sm:grid-cols-2 lg:grid-cols-5">
          {items.map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 80} className="relative border-b border-mx-ink/15 py-8 sm:pr-6 lg:border-b-0">
              <span aria-hidden className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-mx-bronze" />
              <p className="font-[family-name:var(--font-display-maxar)] text-4xl text-mx-ink">{t.year}</p>
              <p className="mt-3 font-semibold text-mx-text">{t.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-mx-muted">{t.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────── Contacto ───────── */
function Contact() {
  return (
    <section id="contacto" aria-labelledby="contacto-t" className="scroll-mt-20 bg-white py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Reveal>
            <Eyebrow>Contacto</Eyebrow>
            <h2 id="contacto-t" className="mt-6 font-[family-name:var(--font-display-maxar)] text-4xl leading-[1.08] text-mx-ink sm:text-5xl">
              Conversemos.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-mx-muted">Escríbanos y dirigiremos su mensaje a la empresa indicada, o contacte directamente a cada compañía.</p>
          </Reveal>
          <div className="mt-12 space-y-8">
            {companies.map((c) => (
              <Reveal key={c.slug}>
                <div style={{ borderColor: c.colors.primary }} className="border-l-2 pl-5">
                  <p className="font-semibold text-mx-ink">{c.legalName}</p>
                  <ul className="mt-2 space-y-1 text-sm text-mx-muted">
                    <li>
                      {c.contact.phones.map((p, i) => (
                        <span key={p}>
                          {i > 0 && " · "}
                          <a href={telUrl(p)} className="hover:text-mx-ink hover:underline">{formatPhone(p)}</a>
                        </span>
                      ))}
                    </li>
                    {c.contact.emails.slice(0, 1).map((e) => (
                      <li key={e}><a href={mailtoUrl(e)} className="break-all hover:text-mx-ink hover:underline">{e}</a></li>
                    ))}
                    <li>
                      <a href={mapsLinkUrl(companyAddress(c))} target="_blank" rel="noopener noreferrer" className="inline-flex items-start gap-1.5 hover:text-mx-ink hover:underline">
                        <MapPin aria-hidden className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {c.contact.address.street}, {c.contact.address.neighborhood}, {c.contact.address.city}
                      </a>
                    </li>
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={100} className="rounded-md border border-mx-stone bg-mx-ivory/60 p-6 sm:p-10">
          <MaxarContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export default function MaxarHome() {
  return (
    <>
      <Hero />
      <Group />
      <Companies />
      <Purpose />
      <History />
      <Contact />
    </>
  );
}
