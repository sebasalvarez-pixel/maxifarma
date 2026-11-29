import type { Metadata } from "next";
import { Compass, Flag, Users2 } from "lucide-react";
import { mission, teamAreas, timeline, values, vision } from "@/config/content";
import { site } from "@/config/site";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Card } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Nosotros",
  description: `Historia, misión, visión y valores de ${site.legalName}, empresa del sector farmacéutico fundada en ${site.foundedYear}.`,
  alternates: { canonical: "/maxifarma/nosotros" },
};

export default function NosotrosPage() {
  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Experiencia farmacéutica con atención humana."
        intro={`Desde ${site.foundedYear} acompañamos a instituciones del sector salud con la comercialización, distribución y dispensación de tecnologías de la salud.`}
        crumbs={[{ label: "Nosotros" }]}
      />

      <Section labelledBy="historia">
        <SectionHeading id="historia" eyebrow="Historia" title="Una trayectoria construida por etapas." />
        <ol className="relative mt-16 ml-3 border-l-2 border-line sm:ml-0 sm:border-l-0">
          <div aria-hidden className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-navy via-navy/40 to-pulse sm:block" />
          {timeline.map((t, i) => (
            <Reveal as="li" key={t.year} delay={i * 80} className="relative mb-12 pl-8 last:mb-0 sm:grid sm:grid-cols-2 sm:gap-16 sm:pl-0">
              <span aria-hidden className="absolute -left-[0.6rem] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-navy ring-2 ring-navy sm:left-1/2 sm:-translate-x-1/2" />
              <div className={i % 2 ? "sm:col-start-2" : "sm:text-right"}>
                <p className="text-5xl font-bold tracking-tight text-navy">{t.year}</p>
                <h3 className="mt-2 text-xl font-bold text-ink">{t.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="ice" labelledBy="proposito">
        <h2 id="proposito" className="sr-only">Misión y visión</h2>
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="h-full p-8 sm:p-10">
              <Compass aria-hidden className="h-8 w-8 text-navy" strokeWidth={1.5} />
              <h3 className="mt-6 text-2xl font-bold text-navy">Misión</h3>
              <p className="mt-4 text-lg leading-relaxed text-muted">{mission}</p>
            </Card>
          </Reveal>
          <Reveal delay={100}>
            <Card className="h-full border-navy bg-navy p-8 text-white sm:p-10">
              <Flag aria-hidden className="h-8 w-8 text-white" strokeWidth={1.5} />
              <h3 className="mt-6 text-2xl font-bold">Visión 2028</h3>
              <p className="mt-4 text-lg leading-relaxed text-white/80">{vision}</p>
              <p className="mt-6 text-sm text-white/60">Objetivo institucional en construcción.</p>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section labelledBy="valores">
        <SectionHeading
          id="valores"
          eyebrow="Valores y filosofía"
          title="Cuatro valores que orientan cada decisión."
          intro="Nuestra filosofía empresarial parte de una idea simple: detrás de cada pedido hay una institución que confía y una persona que espera."
        />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 80}>
              <Card className="h-full">
                <span className="text-sm font-bold text-navy/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 text-xl font-bold text-navy">{v.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
              </Card>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="navy" labelledBy="equipo">
        <div className="grid gap-14 lg:grid-cols-2">
          <SectionHeading
            id="equipo"
            dark
            eyebrow="Equipo de trabajo y capacidad operativa"
            title="Áreas especializadas que trabajan de forma coordinada."
            intro="Nuestra operación integra áreas administrativas, técnicas, logísticas y de control. La dirección técnica y la regencia supervisan los procesos farmacéuticos."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {teamAreas.map((a) => (
              <li key={a} className="flex items-center gap-3 rounded-xl bg-white/[0.06] px-5 py-4 ring-1 ring-white/10">
                <Users2 aria-hidden className="h-5 w-5 shrink-0 text-slate-brand" /> <span className="font-medium">{a}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
