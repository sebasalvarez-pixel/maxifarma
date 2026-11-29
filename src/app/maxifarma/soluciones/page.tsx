import type { Metadata } from "next";
import { solutions } from "@/config/content";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { LinkCard } from "@/components/ui/card";
import { Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { LogisticsSection, ProcessSection } from "@/components/sections/operations";

export const metadata: Metadata = {
  title: "Soluciones farmacéuticas",
  description: "Comercialización, distribución, dispensación, logística farmacéutica, atención institucional y suministro especializado.",
  alternates: { canonical: "/maxifarma/soluciones" },
};

export default function SolucionesPage() {
  return (
    <>
      <PageHero
        eyebrow="Soluciones"
        title="Soluciones para cada etapa del suministro farmacéutico."
        intro="Seis líneas de servicio integradas en una sola operación, con trazabilidad y atención institucional."
        crumbs={[{ label: "Soluciones" }]}
      />
      <Section>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
              <LinkCard href={`/maxifarma/soluciones/${s.slug}`} icon={<Icon name={s.icon} className="h-6 w-6" />} title={s.title} text={s.summary} cta="Conocer la solución" />
            </Reveal>
          ))}
        </ul>
      </Section>
      <ProcessSection />
      <LogisticsSection />
      <CtaBand />
    </>
  );
}
