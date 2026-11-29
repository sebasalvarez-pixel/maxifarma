import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Scale } from "lucide-react";
import { legalNav } from "@/config/navigation";
import { site, fullAddress } from "@/config/site";
import { PageHero } from "@/components/sections/page-hero";
import { Notice } from "@/components/ui/card";
import { Section } from "@/components/ui/layout";

/**
 * Estructuras base de documentos legales. NO son textos jurídicos definitivos:
 * deben ser redactados/validados por la asesoría jurídica de MAXIFARMA.
 * Por eso estas rutas se marcan noindex hasta su aprobación.
 */
const docs: Record<string, { sections: { h: string; p: string }[] }> = {
  privacidad: {
    sections: [
      { h: "Responsable", p: `${site.legalName}, ${fullAddress()}. Correo: ${site.contact.emails[0].address}.` },
      { h: "Información que recopilamos", p: "Datos de contacto que usted suministra en los formularios del sitio (nombre, correo, teléfono, institución, NIT y mensaje)." },
      { h: "Uso de la información", p: "Atender solicitudes de contacto y cotización. No se usan datos de salud para fines comerciales ni publicitarios." },
      { h: "Sus derechos", p: "Conocer, actualizar, rectificar y suprimir sus datos, y revocar la autorización, conforme a la Ley 1581 de 2012." },
    ],
  },
  "tratamiento-de-datos": {
    sections: [
      { h: "Marco normativo", p: "Ley 1581 de 2012, Decreto 1377 de 2013 (compilado en el Decreto 1074 de 2015) y lineamientos de la Superintendencia de Industria y Comercio." },
      { h: "Finalidades", p: "Gestión de solicitudes comerciales, relación con clientes institucionales y cumplimiento de obligaciones legales." },
      { h: "Datos sensibles", p: "Los datos relativos a la salud son sensibles. Su tratamiento requiere autorización explícita, se limita a lo necesario y nunca se usa para segmentación publicitaria." },
      { h: "Canal de atención", p: `Consultas y reclamos sobre datos personales: ${site.contact.emails[0].address}.` },
    ],
  },
  terminos: {
    sections: [
      { h: "Objeto", p: "Condiciones de uso del sitio web institucional de MAXIFARMA." },
      { h: "Información institucional", p: "El contenido del sitio es informativo y no constituye recomendación médica ni oferta de venta de medicamentos." },
      { h: "Propiedad intelectual", p: "La marca y el logotipo MAXIFARMA pertenecen a su titular. Marcas de terceros pertenecen a sus respectivos dueños." },
    ],
  },
  cookies: {
    sections: [
      { h: "Uso actual", p: "El sitio no instala cookies de analítica ni de publicidad. Si en el futuro se habilita Google Analytics, se solicitará su consentimiento previo." },
      { h: "Servicios de terceros", p: "El mapa de la página de contacto es provisto por Google Maps y puede establecer sus propias cookies al cargarse." },
    ],
  },
  pqr: {
    sections: [
      { h: "Peticiones, quejas y reclamos", p: `Puede radicar su PQR a través del formulario de contacto o al correo ${site.contact.emails[0].address}.` },
      { h: "Tiempos de respuesta", p: "Los plazos de respuesta serán definidos por MAXIFARMA conforme a la normativa aplicable." },
    ],
  },
};

const titleOf = (slug: string) => legalNav.find((l) => l.href === `/maxifarma/legal/${slug}`)?.label;

export const generateStaticParams = () => Object.keys(docs).map((slug) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/maxifarma/legal/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const title = titleOf(slug);
  return title ? { title, robots: { index: false, follow: true } } : {};
}

export default async function LegalPage({ params }: PageProps<"/maxifarma/legal/[slug]">) {
  const { slug } = await params;
  const doc = docs[slug];
  const title = titleOf(slug);
  if (!doc || !title) notFound();
  return (
    <>
      <PageHero eyebrow="Legal" title={title} crumbs={[{ label: "Legal" }, { label: title }]} />
      <Section>
        <div className="mx-auto max-w-3xl">
          <Notice tone="warning" title="Documento en revisión jurídica" icon={<Scale className="h-5 w-5" />}>
            Esta es una estructura base. El texto definitivo será publicado tras la validación de la asesoría jurídica de {site.legalName}.
          </Notice>
          <div className="mt-12 space-y-10">
            {doc.sections.map((s) => (
              <section key={s.h}>
                <h2 className="text-xl font-bold text-navy">{s.h}</h2>
                <p className="mt-3 text-lg leading-relaxed text-ink/85">{s.p}</p>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
