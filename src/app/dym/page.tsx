import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { companyBySlug } from "@/config/group";
import { dym, dymClients, dymLines } from "@/config/dym";
import { whatsappUrl } from "@/lib/links";
import { Reveal } from "@/components/ui/reveal";
import { DymButton, DymKicker, DymTitle } from "@/components/dym/ui";
import { DymCoverage } from "@/components/dym/coverage";

export const metadata: Metadata = {
  title: { absolute: "D&M Dotaciones Médicas y Suministros S.A.S. — Portafolio de productos y servicios" },
  description: `«${dym.concept}» ${dym.intro}`,
  alternates: { canonical: "/dym" },
};

export default function DymHome() {
  const c = companyBySlug("dym");
  const withLogo = dymClients.filter((x) => x.logo);
  return (
    <>
      {/* Hero */}
      <section className="on-dark dym-stripes relative overflow-hidden bg-dym-petrol text-white">
        <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8 lg:pb-28 lg:pt-20">
          <div className="motion-safe:animate-fade-up">
            <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-white/70">
              <span className="rounded-[2px] border border-white/25 px-2 py-0.5 tracking-[0.15em]">NIT {c.nit}</span>
              Empresa huilense del sector salud
            </p>
            <h1 className="mt-6 font-[family-name:var(--font-display-dym)] text-[3.2rem] font-bold uppercase leading-[0.92] sm:text-7xl lg:text-[5.5rem]">
              Portafolio
              <span className="block text-dym-sky">de productos y servicios</span>
            </h1>
            <span aria-hidden className="mt-6 block h-1 w-16 bg-dym-lime" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{dym.intro}</p>
            <p className="mt-4 max-w-xl italic text-white/70">«{dym.concept}»</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <DymButton href="/dym/contacto#cotizacion">
                Solicitar cotización <ArrowRight aria-hidden className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
              </DymButton>
              <DymButton href={dym.portfolioPdf.url} external variant="outline-light">
                <Download aria-hidden className="h-5 w-5" /> Descargar portafolio
              </DymButton>
            </div>
          </div>
          <ul className="grid content-end gap-px self-end overflow-hidden rounded-[3px] bg-white/10 sm:grid-cols-2 lg:grid-cols-1">
            {dymLines.map((l, i) => (
              <li key={l.key} className="motion-safe:animate-fade-up" style={{ animationDelay: `${120 + i * 70}ms` }}>
                <Link href={`/dym/portafolio?linea=${l.key}`} className="group flex items-center gap-4 bg-dym-petrol-3/85 px-5 py-4 backdrop-blur transition-colors hover:bg-dym-petrol-3">
                  <span className="font-[family-name:var(--font-display-dym)] text-xl font-bold text-dym-lime">{l.code}</span>
                  <span className="flex-1 font-[family-name:var(--font-display-dym)] text-lg font-semibold uppercase tracking-wide">{l.title}</span>
                  <ArrowRight aria-hidden className="h-4 w-4 text-white/50 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quiénes somos */}
      <section aria-labelledby="qs-t" className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:gap-20 lg:px-8">
          <Reveal>
            <DymKicker n="01">Empresa huilense del sector salud</DymKicker>
            <DymTitle id="qs-t" className="text-4xl sm:text-5xl lg:text-6xl">Quiénes somos</DymTitle>
            <p className="mt-8 text-lg leading-relaxed text-dym-ink/85">{dym.about}</p>
            <DymButton href="/dym/nosotros" variant="outline" className="mt-8">Conozca la compañía</DymButton>
            <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[3px] border-b-4 border-dym-lime">
              <Image src="/brands/maxar/fotos/equipo-dym.jpg" alt="Equipo de D&M Dotaciones Médicas y Suministros en Neiva" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </Reveal>
          <div className="grid content-start gap-4">
            {dym.capacities.map((cap, i) => (
              <Reveal key={cap.title} delay={i * 90}>
                <div className="flex gap-5 border-l-[3px] border-dym-sky bg-dym-mist px-6 py-6">
                  <span className="font-[family-name:var(--font-display-dym)] text-3xl font-bold text-dym-sky">0{i + 1}</span>
                  <div>
                    <p className="font-[family-name:var(--font-display-dym)] text-xl font-bold uppercase tracking-wide text-dym-petrol">{cap.title}</p>
                    <p className="mt-1 text-dym-muted">{cap.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={300}>
              <p className="bg-dym-petrol px-6 py-5 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase leading-snug tracking-wide text-white">{dym.priority}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Líneas */}
      <section aria-labelledby="lineas-t" className="bg-dym-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <DymKicker n="02">Qué ofrecemos</DymKicker>
              <DymTitle id="lineas-t" className="text-4xl sm:text-5xl lg:text-6xl">Líneas de productos</DymTitle>
            </Reveal>
            <DymButton href="/dym/portafolio" variant="petrol">Explorar portafolio</DymButton>
          </div>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {dymLines.map((l, i) => (
              <Reveal as="li" key={l.key} delay={i * 70}>
                <Link href={`/dym/portafolio?linea=${l.key}`} className="group flex h-full flex-col border-t-[3px] border-dym-sky bg-white p-6 transition-all hover:-translate-y-1 hover:border-dym-lime hover:shadow-[0_24px_40px_-28px_rgb(12_59_84/0.7)]">
                  <span className="font-[family-name:var(--font-display-dym)] text-4xl font-bold text-dym-petrol/15 transition-colors group-hover:text-dym-sky">{l.code}</span>
                  <span className="mt-6 font-[family-name:var(--font-display-dym)] text-xl font-bold uppercase leading-tight tracking-wide text-dym-petrol">{l.title}</span>
                  <span className="mt-2 flex-1 text-sm leading-relaxed text-dym-muted">{l.short}</span>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-dym-petrol">
                    Ver línea <ArrowRight aria-hidden className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {dym.improvement.map((m) => (
              <p key={m.title} className="rounded-[3px] border border-dym-line bg-white px-5 py-4 text-sm text-dym-muted">
                <strong className="text-dym-petrol">{m.title}.</strong> {m.text}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Clientes */}
      <section aria-labelledby="cli-t" className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <DymKicker n="03">Respaldo institucional</DymKicker>
              <DymTitle id="cli-t" className="text-4xl sm:text-5xl lg:text-6xl">Nuestros clientes</DymTitle>
              <p className="mt-6 max-w-2xl text-lg text-dym-muted">Instituciones prestadoras de servicios de salud del Huila y la región que confían en nuestra operación de suministro.</p>
            </Reveal>
            <DymButton href="/dym/clientes" variant="outline">Ver todos ({dymClients.length})</DymButton>
          </div>
          <ul className="mt-12 grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-9">
            {withLogo.map((cl) => (
              <li key={cl.name} className="flex aspect-square items-center justify-center rounded-[3px] border border-dym-line bg-white p-2" title={`${cl.name} · ${cl.city}`}>
                <Image src={cl.logo!} alt={cl.name} width={160} height={160} className="h-full w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cobertura */}
      <section aria-labelledby="cob-t" className="bg-dym-mist py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <DymKicker n="04">Presencia regional</DymKicker>
            <DymTitle id="cob-t" className="text-4xl sm:text-5xl lg:text-6xl">Cobertura en el Huila</DymTitle>
            <p className="mt-6 max-w-2xl text-lg text-dym-muted">Municipios donde se encuentran las instituciones prestadoras de servicios de salud que confían en nuestra operación de suministro. Seleccione un municipio para ubicarlo en el mapa.</p>
          </Reveal>
          <div className="mt-12">
            <DymCoverage clients={dymClients} />
          </div>
        </div>
      </section>

      {/* Valores */}
      <section aria-labelledby="val-t" className="on-dark bg-dym-petrol py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <DymKicker n="05" light>Cultura organizacional</DymKicker>
            <DymTitle id="val-t" light className="text-4xl sm:text-5xl lg:text-6xl">Nuestros valores</DymTitle>
          </Reveal>
          <ol className="mt-12 grid gap-px overflow-hidden bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {dym.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="bg-dym-petrol p-7">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] bg-dym-lime font-[family-name:var(--font-display-dym)] font-bold text-dym-petrol">0{i + 1}</span>
                <p className="mt-6 font-[family-name:var(--font-display-dym)] text-2xl font-bold uppercase tracking-wide">{v.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <DymKicker>Contáctenos</DymKicker>
            <DymTitle className="text-4xl sm:text-5xl">Hablemos de su próximo suministro</DymTitle>
            <p className="mt-6 max-w-xl text-lg text-dym-muted">Indíquenos referencias, cantidades y fecha requerida. Nuestro equipo atenderá su solicitud y confirmará disponibilidad y tiempos de entrega.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <DymButton href="/dym/contacto#cotizacion">Solicitar cotización</DymButton>
            <DymButton href={whatsappUrl("Hola D&M, quisiera solicitar una cotización.", c.contact.whatsapp)} external variant="outline">WhatsApp</DymButton>
          </div>
        </div>
      </section>
    </>
  );
}
