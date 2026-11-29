import type { Metadata } from "next";
import Image from "next/image";
import { companyBySlug } from "@/config/group";
import { dym } from "@/config/dym";
import { Reveal } from "@/components/ui/reveal";
import { DymButton, DymKicker, DymPageHero, DymTitle } from "@/components/dym/ui";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description: "Empresa huilense del sector salud: infraestructura, talento humano calificado y logística para responder a los requerimientos de las instituciones.",
  alternates: { canonical: "/dym/nosotros" },
};

export default function NosotrosDym() {
  const c = companyBySlug("dym");
  return (
    <>
      <DymPageHero kicker="Empresa huilense del sector salud" title="Quiénes somos" intro={dym.priority} />
      {/* Foto completa en su proporción real (sin cortar cabezas), sobrepuesta al borde del encabezado. */}
      <div className="bg-[linear-gradient(to_bottom,var(--color-dym-petrol)_0_35%,transparent_35%)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <figure className="relative aspect-[1920/948] overflow-hidden lg:aspect-[16/7] rounded-[3px] shadow-[0_30px_60px_-30px_rgb(12_59_84/0.55)]">
            <Image src="/brands/maxar/fotos/equipo-dym.jpg" alt="Talento humano de D&M Dotaciones Médicas y Suministros" fill sizes="(min-width: 1280px) 1216px, 100vw" className="object-cover object-[center_30%]" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5 bg-[linear-gradient(90deg,#1E9CD7_0_60%,#8FBE3F_60%_100%)]" />
          </figure>
        </div>
      </div>
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr] lg:gap-20 lg:px-8">
          <Reveal>
            <p className="text-xl leading-relaxed text-dym-ink/85">{dym.about}</p>
          </Reveal>
          <Reveal delay={100}>
            <dl className="bg-dym-petrol p-7 text-white">
              <dt className="text-xs font-semibold uppercase tracking-[0.28em] text-white/60">Razón social</dt>
              <dd className="mt-2 font-[family-name:var(--font-display-dym)] text-2xl font-bold uppercase leading-tight">{c.legalName}</dd>
              <dt className="mt-5 text-xs font-semibold uppercase tracking-[0.28em] text-white/60">NIT</dt>
              <dd className="mt-1 font-mono text-lg">{c.nit}</dd>
            </dl>
          </Reveal>
        </div>
        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-dym-muted">Actividad económica — códigos CIIU</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {dym.ciiu.map((x) => (
              <li key={x.code} className="border-t-[3px] border-dym-sky bg-dym-mist px-5 py-5">
                <p className="font-mono text-2xl font-semibold text-dym-petrol">{x.code}</p>
                <p className="mt-1 text-sm text-dym-muted">{x.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cap-t" className="bg-dym-mist py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DymKicker n="01">Capacidad operativa</DymKicker>
          <DymTitle id="cap-t" className="text-4xl sm:text-5xl">Infraestructura, talento y logística</DymTitle>
          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {dym.capacities.map((cap, i) => (
              <Reveal as="li" key={cap.title} delay={i * 90} className="bg-white p-8">
                <span className="font-[family-name:var(--font-display-dym)] text-5xl font-bold text-dym-sky">0{i + 1}</span>
                <p className="mt-6 font-[family-name:var(--font-display-dym)] text-2xl font-bold uppercase tracking-wide text-dym-petrol">{cap.title}</p>
                <p className="mt-2 text-dym-muted">{cap.text}</p>
              </Reveal>
            ))}
          </ul>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {dym.improvement.map((m) => (
              <div key={m.title} className="border-l-[3px] border-dym-lime bg-white px-6 py-5">
                <p className="font-[family-name:var(--font-display-dym)] text-xl font-bold uppercase tracking-wide text-dym-petrol">{m.title}</p>
                <p className="mt-1 text-dym-muted">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="val-t" className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DymKicker n="02">Cultura organizacional</DymKicker>
          <DymTitle id="val-t" className="text-4xl sm:text-5xl">Nuestros valores</DymTitle>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2">
            {dym.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="flex gap-5 border border-dym-line p-7">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] bg-dym-lime font-[family-name:var(--font-display-dym)] text-lg font-bold text-dym-petrol">0{i + 1}</span>
                <div>
                  <p className="font-[family-name:var(--font-display-dym)] text-2xl font-bold uppercase tracking-wide text-dym-petrol">{v.title}</p>
                  <p className="mt-2 leading-relaxed text-dym-muted">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <p className="mt-10 bg-dym-petrol px-7 py-6 text-center font-[family-name:var(--font-display-dym)] text-xl font-bold uppercase tracking-wide text-white">{dym.priority}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <DymButton href="/dym/portafolio" variant="petrol">Ver portafolio</DymButton>
            <DymButton href="/dym/contacto#cotizacion">Solicitar cotización</DymButton>
          </div>
        </div>
      </section>
    </>
  );
}
