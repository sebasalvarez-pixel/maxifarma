import type { Metadata } from "next";
import { ArrowRight, BadgeCheck, ClipboardList, FileSignature, PackageSearch, UserCheck, Truck } from "lucide-react";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { ButtonLink } from "@/components/ui/button";
import { Card, Notice } from "@/components/ui/card";
import { Section, SectionHeading } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Instituciones",
  description: "Atención institucional para IPS, clínicas, especialistas y compradores corporativos: registro, cotizaciones y seguimiento.",
  alternates: { canonical: "/maxifarma/instituciones" },
};

const steps = [
  { icon: FileSignature, title: "Solicitud de registro", text: "Envíe los datos de su organización (razón social, NIT y contacto autorizado)." },
  { icon: UserCheck, title: "Validación", text: "Nuestro equipo verifica la información y aprueba el acceso institucional." },
  { icon: ClipboardList, title: "Cotizaciones", text: "Solicite cotizaciones con cantidades, vigencia y condiciones explícitas." },
  { icon: Truck, title: "Pedido y seguimiento", text: "Las cotizaciones aprobadas se convierten en pedidos con despacho trazable." },
];

const features = [
  "Asesor comercial asignado a su organización",
  "Catálogo autorizado según su perfil institucional",
  "Historial de cotizaciones y pedidos",
  "Condiciones comerciales configuradas por institución",
  "Seguimiento del estado de cada solicitud",
  "Documentación ordenada para su área de compras",
];

export default function InstitucionesPage() {
  return (
    <>
      <PageHero
        eyebrow="Instituciones"
        title="Un canal dedicado para el sector salud institucional."
        intro="Para IPS, clínicas, especialistas y compradores corporativos que requieren un aliado confiable en el suministro de tecnologías de la salud."
        crumbs={[{ label: "Instituciones" }]}
      >
        <ButtonLink href="/maxifarma/cotizar?tipo=registro" variant="light" size="lg">
          Registrar mi institución <ArrowRight aria-hidden className="h-4 w-4" />
        </ButtonLink>
        <ButtonLink href="/maxifarma/cotizar" variant="outline-light" size="lg">
          Solicitar cotización institucional
        </ButtonLink>
      </PageHero>

      <Section labelledBy="pasos">
        <SectionHeading id="pasos" eyebrow="Cómo funciona" title="De la solicitud al pedido, en cuatro pasos." />
        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80}>
              <Card className="h-full">
                <div className="flex items-center justify-between">
                  <s.icon aria-hidden className="h-7 w-7 text-navy" strokeWidth={1.5} />
                  <span className="text-sm font-bold text-navy/40">Paso {i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
              </Card>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="ice" labelledBy="portal">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              id="portal"
              eyebrow="Portal institucional"
              title="Todo lo que su área de compras necesita, en un solo lugar."
              intro="El acceso al portal se otorga tras la aprobación de su organización por parte de MAXIFARMA."
            />
            <Notice title="Portal en implementación" icon={<PackageSearch className="h-5 w-5" />} className="mt-8">
              El acceso en línea con usuario y contraseña se habilita en la siguiente fase del proyecto. Hoy puede registrar su institución y
              solicitar cotizaciones; un asesor le responderá directamente.
            </Notice>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal as="li" key={f} delay={(i % 2) * 70} className="flex items-start gap-3 rounded-xl border border-line bg-white p-5">
                <BadgeCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-navy" />
                <span className="font-medium text-ink">{f}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand title="Registre su institución" text="Envíenos los datos de su organización y un asesor validará su acceso." />
    </>
  );
}
