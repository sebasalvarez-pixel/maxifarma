import type { Metadata } from "next";
import { Suspense } from "react";
import { Download } from "lucide-react";
import { dym, dymLines } from "@/config/dym";
import type { DymLine } from "@/server/leads/schema";
import { DymButton, DymPageHero } from "@/components/dym/ui";
import { PortfolioExplorer } from "@/components/dym/portfolio-explorer";

export const metadata: Metadata = {
  title: "Portafolio de productos y servicios",
  description: "Insumos médico-quirúrgicos, dispositivos médicos, medicamentos, limpieza y desinfección hospitalaria y equipos biomédicos.",
  alternates: { canonical: "/dym/portafolio" },
};

async function Explorer({ searchParams }: { searchParams: PageProps<"/dym/portafolio">["searchParams"] }) {
  const l = (await searchParams).linea;
  return <PortfolioExplorer lines={dymLines} initial={typeof l === "string" ? (l as DymLine) : undefined} />;
}

export default function PortafolioPage({ searchParams }: PageProps<"/dym/portafolio">) {
  return (
    <>
      <DymPageHero
        kicker="Qué ofrecemos"
        title="Portafolio de productos y servicios"
        intro="Un portafolio amplio de medicamentos, insumos y dispositivos médicos y productos de limpieza y desinfección hospitalaria, con el que damos solución a las necesidades de nuestros clientes."
      >
        <DymButton href={dym.portfolioPdf.url} external>
          <Download aria-hidden className="h-5 w-5" /> Descargar portafolio
        </DymButton>
        <DymButton href="/dym/contacto#cotizacion" variant="outline-light">Solicitar cotización</DymButton>
      </DymPageHero>
      <section className="bg-dym-mist py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="h-[36rem] animate-pulse rounded bg-white" aria-busy="true" />}>
            <Explorer searchParams={searchParams} />
          </Suspense>
        </div>
      </section>
    </>
  );
}
