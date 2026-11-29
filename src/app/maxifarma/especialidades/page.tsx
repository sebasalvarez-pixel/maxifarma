import type { Metadata } from "next";
import { Info } from "lucide-react";
import { specialties } from "@/config/content";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { LinkCard, Notice } from "@/components/ui/card";
import { Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export const metadata: Metadata = {
  title: "Especialidades",
  description: "Oncología, reumatología, enfermedades huérfanas, hematología, enfermedades respiratorias y otras especialidades. Información institucional.",
  alternates: { canonical: "/maxifarma/especialidades" },
};

export default function EspecialidadesPage() {
  return (
    <>
      <PageHero
        eyebrow="Especialidades"
        title="Áreas terapéuticas que atendemos."
        intro="Suministramos tecnologías de la salud para servicios especializados, en coordinación con instituciones y profesionales tratantes."
        crumbs={[{ label: "Especialidades" }]}
      />
      <Section>
        <Notice title="Contenido institucional" icon={<Info className="h-5 w-5" />} className="mb-12">
          Estas páginas describen nuestro rol de suministro y servicio farmacéutico. No contienen recomendaciones terapéuticas ni promoción de
          medicamentos de venta bajo fórmula médica.
        </Notice>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
              <LinkCard href={`/maxifarma/especialidades/${s.slug}`} icon={<Icon name={s.icon} className="h-6 w-6" />} title={s.title} text={s.summary} />
            </Reveal>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  );
}
