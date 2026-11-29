import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { companies, companyAddress, holding, type Company } from "@/config/group";
import { timeline } from "@/config/content";
import { formatPhone } from "@/config/site";
import { mailtoUrl, mapsLinkUrl, telUrl, whatsappUrl } from "@/lib/links";
import { Reveal } from "@/components/ui/reveal";
import { MaxarContactForm } from "@/components/ecosystem/maxar-contact-form";

export const metadata: Metadata = {
  title: { absolute: `${holding.name} — ${holding.claim}` },
  description: holding.intro,
};

const display = "font-[family-name:var(--font-display-maxar)]";

const capabilities: { label: string; by: Company["slug"][] }[] = [
  { label: "Medicamentos de alto costo", by: ["maxifarma", "dym"] },
  { label: "Medicamentos genéricos y de marca", by: ["maxifarma", "dym"] },
  { label: "Distribución y logística", by: ["maxifarma", "dym"] },
  { label: "Dispensación institucional", by: ["maxifarma"] },
  { label: "Insumos médico-quirúrgicos", by: ["dym"] },
  { label: "Dispositivos médicos", by: ["dym"] },
  { label: "Limpieza y desinfección hospitalaria", by: ["dym"] },
  { label: "Equipos biomédicos: venta, mantenimiento y calibración", by: ["dym"] },
];

function Eyebrow({ children, light }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] ${light ? "text-mx-bronze" : "text-mx-bronze-ink"}`}>
      <span aria-hidden className="h-0.5 w-8 bg-current" />
      {children}
    </p>
  );
}

function H2({ id, children, light, className = "" }: { id?: string; children: React.ReactNode; light?: boolean; className?: string }) {
  return (
    <h2 id={id} className={`${display} mt-5 text-4xl font-semibold leading-[1.02] sm:text-5xl lg:text-6xl ${light ? "text-white" : "text-mx-ink"} ${className}`}>
      {children}
    </h2>
  );
}

/* ───────── Hero ───────── */
function Hero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-mx-ink text-white">
      <Image src={holding.photos.hero} alt="Equipo de MAXAR Holding Group en la sede de Neiva" fill priority sizes="100vw" className="-z-20 object-cover object-[center_35%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(15_32_64/0.94)_0%,rgb(15_32_64/0.82)_45%,rgb(15_32_64/0.35)_100%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-mx-ink to-transparent" />
      <div className="mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-12 pt-32 sm:px-8 lg:pb-16">
        <div className="max-w-4xl motion-safe:animate-fade-up">
          <Eyebrow light>Grupo empresarial · {holding.hq.city}, {holding.hq.region} · Colombia</Eyebrow>
          <h1 className={`${display} mt-7 text-[3.3rem] font-bold uppercase leading-[0.92] tracking-[-0.005em] sm:text-7xl lg:text-[7rem]`}>
            Construimos empresas que <span className="text-mx-bronze">transforman</span> vidas
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">{holding.intro}</p>
          <p className={`${display} mt-6 text-xl font-semibold uppercase tracking-[0.18em] text-white/70`}>{holding.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#empresas" className="group inline-flex h-12 items-center gap-2 rounded-[4px] bg-mx-red px-7 font-semibold text-white transition-colors hover:bg-[#c42a20]">
              Conocer nuestras empresas <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a href="#contacto" className="inline-flex h-12 items-center rounded-[4px] border border-white/40 px-7 font-semibold transition-colors hover:border-white hover:bg-white/10">
              Contacto
            </a>
          </div>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[4px] bg-white/15 sm:grid-cols-2">
          {companies.map((c) => (
            <Link key={c.slug} href={c.href} className="group flex items-center justify-between gap-6 bg-mx-ink/80 px-6 py-5 backdrop-blur transition-colors hover:bg-mx-ink-2">
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.24em] text-white/55">{c.unit}</span>
                <span className={`${display} mt-1 block text-2xl font-semibold`}>{c.shortName}</span>
                <span className="block text-sm text-white/65">{c.lines.slice(0, 3).join(" · ")}</span>
              </span>
              <span aria-hidden className="text-2xl text-mx-bronze transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── Indicadores ───────── */
function Indicators() {
  return (
    <section aria-label="El grupo en cifras" className="border-b border-mx-stone bg-white">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
        {holding.indicators.map((k, i) => (
          <Reveal key={k.label} delay={i * 80} className="border-mx-stone py-9 pr-4 odd:border-r lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0 [&:nth-child(-n+2)]:border-b lg:[&:nth-child(-n+2)]:border-b-0">
            <dt className="sr-only">{k.label}</dt>
            <dd>
              <span className={`${display} block text-5xl font-bold text-mx-ink lg:text-6xl`}>{k.value}</span>
              <span className="mt-2 block font-semibold text-mx-text">{k.label}</span>
              <span className="block text-sm text-mx-muted">{k.detail}</span>
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

/* ───────── El grupo ───────── */
function Group() {
  return (
    <section id="grupo" aria-labelledby="grupo-t" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow>Quiénes somos</Eyebrow>
          <H2 id="grupo-t">Un grupo, varias empresas, un mismo propósito</H2>
          <p className="mt-8 text-xl leading-relaxed text-mx-text">{holding.about}</p>
          <dl className="mt-10 grid gap-x-8 gap-y-5 border-t border-mx-ink/10 pt-8 sm:grid-cols-2">
            {[
              ["Razón social", holding.facts.legalName],
              ["Naturaleza", holding.facts.nature],
              ["Sede", `${holding.hq.city}, ${holding.hq.region} - ${holding.hq.country}`],
              ["Sectores", holding.facts.sectors],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-bold uppercase tracking-[0.2em] text-mx-muted">{k}</dt>
                <dd className="mt-1 font-semibold text-mx-ink">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={120} className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[4px]">
            <Image src={holding.photos.group} alt="Directivos y equipo de MAXAR Holding Group" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div aria-hidden className="absolute -bottom-4 -left-4 -z-10 h-full w-full rounded-[4px] border-2 border-mx-red/70" />
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Nuestras empresas (protagonista) ───────── */
function CompanyPanel({ c, index }: { c: Company; index: number }) {
  const dark = c.logo.onDark;
  return (
    <Reveal delay={index * 120} className="h-full">
      <article className={`group relative flex h-full flex-col overflow-hidden rounded-[4px] shadow-[0_30px_60px_-40px_rgb(15_32_64/0.6)] ${dark ? "on-dark text-white" : "text-[#182238]"}`} style={{ background: dark ? c.colors.primary : "#FFFFFF" }}>
        <div className="relative aspect-[16/9] overflow-hidden">
          {c.photo && <Image src={c.photo} alt={`Equipo y sede de ${c.shortName}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          <div className={`absolute bottom-0 left-6 translate-y-1/2 rounded-[4px] p-4 shadow-lg sm:left-10 ${dark ? "" : "bg-white"}`} style={dark ? { background: c.colors.primary } : undefined}>
            <Image src={c.logo.src} alt={c.legalName} width={c.logo.width} height={c.logo.height} unoptimized={c.logo.src.endsWith(".svg")} className={dark ? "h-14 w-auto sm:h-16" : "h-20 w-auto sm:h-24"} />
          </div>
        </div>
        <div className="flex flex-1 flex-col px-6 pb-8 pt-16 sm:px-10 sm:pb-10 sm:pt-20">
          <p className={`text-xs font-bold uppercase tracking-[0.24em] ${dark ? "text-white/60" : "text-[#5b687d]"}`}>{c.unit}</p>
          <h3 className={`${display} mt-2 text-3xl font-bold sm:text-4xl`}>{c.legalName}</h3>
          <p className={`mt-2 text-lg italic ${dark ? "text-white/85" : "text-[#202656]"}`}>«{c.tagline}»</p>
          <p className={`mt-5 leading-relaxed ${dark ? "text-white/75" : "text-[#5b687d]"}`}>{c.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {c.lines.map((l) => (
              <li key={l} className={`rounded-[3px] px-2.5 py-1 text-sm font-semibold ${dark ? "bg-white/10 text-white" : "bg-[#eef2f7] text-[#202656]"}`}>
                {l}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
            <Link href={c.href} className="inline-flex h-12 items-center gap-2 rounded-[4px] px-6 font-semibold transition-transform active:scale-[0.98]" style={{ background: dark ? c.colors.accent : c.colors.primary, color: dark ? c.colors.primary : "#fff" }}>
              Conocer {c.shortName} <span aria-hidden>→</span>
            </Link>
            <a href={whatsappUrl(`Hola ${c.shortName}, los contacto desde el portal de MAXAR Holding Group.`, c.contact.whatsapp)} target="_blank" rel="noopener noreferrer" className={`inline-flex h-12 items-center gap-2 rounded-[4px] px-4 text-sm font-semibold ${dark ? "text-white/85 hover:bg-white/10" : "text-[#202656] hover:bg-[#eef2f7]"}`}>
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
    <section id="empresas" aria-labelledby="empresas-t" className="scroll-mt-20 bg-mx-stone/70 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <Eyebrow>Nuestras empresas</Eyebrow>
            <H2 id="empresas-t" className="max-w-3xl">Compañías del grupo</H2>
          </Reveal>
          <p className="max-w-md text-mx-muted">Cada empresa es respaldada por MAXAR Holding Group, la matriz del grupo, y conserva su propia identidad y especialidad.</p>
        </div>
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {companies.map((c, i) => (
            <CompanyPanel key={c.slug} c={c} index={i} />
          ))}
        </div>

        <Reveal className="mt-20">
          <h3 className="text-xs font-bold uppercase tracking-[0.28em] text-mx-muted">Capacidades del grupo</h3>
          <ul className="mt-6 divide-y divide-mx-ink/10 border-y border-mx-ink/10">
            {capabilities.map((cap) => (
              <li key={cap.label} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-lg font-semibold text-mx-ink">{cap.label}</span>
                <span className="flex gap-2">
                  {cap.by.map((s) => {
                    const c = companies.find((x) => x.slug === s)!;
                    return (
                      <Link key={s} href={c.href} className="rounded-[3px] px-3 py-1 text-xs font-bold tracking-wide text-white transition-opacity hover:opacity-85" style={{ background: c.colors.primary }}>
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

/* ───────── Propósito y valores ───────── */
function Purpose() {
  return (
    <section id="proposito" aria-labelledby="proposito-t" className="on-dark relative isolate scroll-mt-20 overflow-hidden bg-mx-ink py-24 text-white lg:py-32">
      <div aria-hidden className="mx-lines absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal>
            <Eyebrow light>Nuestra esencia · Propósito y promesa</Eyebrow>
            <H2 id="proposito-t" light className="uppercase">
              Construimos empresas que transforman vidas
            </H2>
          </Reveal>
          <Reveal delay={100}>
            <p className="text-lg leading-relaxed text-white/80">{holding.purpose}</p>
            <p className={`${display} mt-5 text-xl font-semibold uppercase tracking-[0.16em] text-mx-bronze`}>{holding.tagline}</p>
          </Reveal>
        </div>
        <ol className="mt-16 grid gap-px overflow-hidden rounded-[4px] bg-white/10 md:grid-cols-3">
          {holding.pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 100} className="bg-mx-ink p-8 lg:p-10">
              <span className={`${display} text-lg font-bold text-mx-bronze`}>0{i + 1}</span>
              <h3 className={`${display} mt-5 text-3xl font-semibold`}>{p.title}</h3>
              <p className="mt-3 leading-relaxed text-white/70">{p.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section id="valores" aria-labelledby="valores-t" className="scroll-mt-20 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>Valores y responsabilidad</Eyebrow>
            <H2 id="valores-t">Lo que nos guía</H2>
            <p className="mt-6 text-lg leading-relaxed text-mx-muted">Nuestros valores sostienen la forma en que operamos como grupo y en cada una de nuestras empresas.</p>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-[4px] bg-mx-stone sm:grid-cols-2">
            {holding.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 2) * 70} className={`bg-white p-6 ${i === holding.values.length - 1 ? "sm:col-span-2" : ""}`}>
                <p className={`${display} text-2xl font-semibold text-mx-ink`}>
                  <span aria-hidden className="mr-2 text-mx-red">/</span>
                  {v.title}
                </p>
                <p className="mt-1.5 text-mx-muted">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        <Reveal className="mt-14 grid gap-6 rounded-[4px] border-l-4 border-mx-red bg-white p-8 sm:p-10 lg:grid-cols-[0.6fr_1.4fr]">
          <h3 className={`${display} text-3xl font-semibold text-mx-ink`}>Responsabilidad social: crecer con impacto</h3>
          <p className="text-lg leading-relaxed text-mx-muted">{holding.social}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────── Equipo ───────── */
function Team() {
  return (
    <section aria-labelledby="equipo-t" className="overflow-hidden bg-white py-24 lg:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
        <Reveal>
          <Eyebrow>Nuestro equipo</Eyebrow>
          <H2 id="equipo-t">17 personas que hacen posible el grupo</H2>
        </Reveal>
        <p className="max-w-md text-mx-muted">Gerencia, dirección técnica, farmacia, calidad, logística, finanzas, marketing y servicio al cliente trabajando en Neiva.</p>
      </div>
      <ul className="mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {holding.photos.team.map((src, i) => (
          <li key={src} className="relative aspect-[3/4] w-56 shrink-0 snap-start overflow-hidden rounded-[4px] bg-mx-stone sm:w-64">
            <Image src={src} alt={`Colaborador ${i + 1} del equipo del grupo`} fill sizes="256px" className="object-cover object-[60%_center] transition-transform duration-700 hover:scale-[1.04]" />
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── Trayectoria ───────── */
function History() {
  return (
    <section id="trayectoria" aria-labelledby="tray-t" className="scroll-mt-20 bg-mx-stone/70 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <Eyebrow>Trayectoria de la unidad de salud</Eyebrow>
          <H2 id="tray-t">Hitos de MAXIFARMA</H2>
        </Reveal>
        <ol className="mt-16 grid border-t-2 border-mx-ink/15 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ...timeline.map((t) => ({ year: String(t.year), title: t.title, text: t.text })),
            { year: "Hoy", title: "MAXAR Holding Group", text: "Integra a MAXIFARMA y a D&M Dotaciones Médicas y Suministros bajo una misma cultura." },
          ].map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 80} className="relative border-b border-mx-ink/10 py-8 sm:pr-6 lg:border-b-0">
              <span aria-hidden className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-mx-red" />
              <p className={`${display} text-5xl font-bold text-mx-ink`}>{t.year}</p>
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
    <section id="contacto" aria-labelledby="contacto-t" className="scroll-mt-20 bg-white">
      <div className="relative h-56 overflow-hidden sm:h-72 lg:h-80">
        <Image src={holding.photos.contact} alt="Atención al cliente en la sede del grupo" fill sizes="100vw" className="object-cover object-[center_30%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-mx-ink/85 to-mx-ink/20" />
        <div className="on-dark absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-5 pb-10 text-white sm:px-8">
          <Eyebrow light>Contacto</Eyebrow>
          <H2 id="contacto-t" light>Hablemos</H2>
        </div>
      </div>
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-24">
        <div>
          <p className="text-lg leading-relaxed text-mx-muted">Escríbenos y te orientamos hacia la unidad de negocio adecuada del grupo.</p>
          <ul className="mt-8 space-y-4">
            <li className="flex gap-3">
              <MapPin aria-hidden className="mt-1 h-5 w-5 shrink-0 text-mx-red" />
              <span><span className="block text-sm font-bold uppercase tracking-[0.18em] text-mx-muted">Sede</span>{holding.hq.city}, {holding.hq.region} - {holding.hq.country}</span>
            </li>
            <li className="flex gap-3">
              <Mail aria-hidden className="mt-1 h-5 w-5 shrink-0 text-mx-red" />
              <span><span className="block text-sm font-bold uppercase tracking-[0.18em] text-mx-muted">Correo del grupo</span><a href={mailtoUrl(holding.contact.email)} className="font-semibold text-mx-ink hover:underline">{holding.contact.email}</a></span>
            </li>
            <li className="flex gap-3">
              <Clock aria-hidden className="mt-1 h-5 w-5 shrink-0 text-mx-red" />
              <span><span className="block text-sm font-bold uppercase tracking-[0.18em] text-mx-muted">Horario</span>{holding.contact.hours}</span>
            </li>
          </ul>
          <h3 className="mt-12 text-sm font-bold uppercase tracking-[0.18em] text-mx-muted">Contacto directo por empresa</h3>
          <div className="mt-5 space-y-6">
            {companies.map((c) => (
              <div key={c.slug} style={{ borderColor: c.colors.primary }} className="border-l-4 pl-5">
                <p className="font-bold text-mx-ink">{c.legalName}</p>
                <ul className="mt-1.5 space-y-1 text-mx-muted">
                  <li>
                    {c.contact.phones.map((p, i) => (
                      <span key={p}>
                        {i > 0 && " · "}
                        <a href={telUrl(p)} className="hover:text-mx-ink hover:underline">{formatPhone(p)}</a>
                      </span>
                    ))}
                  </li>
                  <li><a href={mailtoUrl(c.contact.emails[0])} className="break-all hover:text-mx-ink hover:underline">{c.contact.emails[0]}</a></li>
                  <li>
                    <a href={mapsLinkUrl(companyAddress(c))} target="_blank" rel="noopener noreferrer" className="hover:text-mx-ink hover:underline">
                      {c.contact.address.street}, {c.contact.address.neighborhood}, {c.contact.address.city}
                    </a>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
        <Reveal delay={100} className="rounded-[4px] border border-mx-stone bg-mx-ivory p-6 sm:p-10">
          <h3 className={`${display} mb-6 text-3xl font-semibold text-mx-ink`}>Escríbenos</h3>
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
      <Indicators />
      <Group />
      <Companies />
      <Purpose />
      <Values />
      <Team />
      <History />
      <Contact />
    </>
  );
}
