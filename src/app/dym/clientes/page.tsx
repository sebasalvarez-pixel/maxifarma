import type { Metadata } from "next";
import Image from "next/image";
import { Info } from "lucide-react";
import { dymClients, dymClientsNote, dymLines } from "@/config/dym";
import { Reveal } from "@/components/ui/reveal";
import { DymButton, DymKicker, DymPageHero, DymTitle } from "@/components/dym/ui";
import { DymCoverage } from "@/components/dym/coverage";

export const metadata: Metadata = {
  title: "Clientes y marcas",
  description: "Instituciones prestadoras de servicios de salud del Huila y la región, marcas aliadas y certificaciones declaradas por fabricantes.",
  alternates: { canonical: "/dym/clientes" },
};

export default function ClientesDym() {
  const insumos = dymLines.find((l) => l.key === "insumos")!;
  const limpieza = dymLines.find((l) => l.key === "limpieza")!;
  return (
    <>
      <DymPageHero
        kicker="Respaldo institucional"
        title="Clientes y marcas"
        intro="Instituciones prestadoras de servicios de salud del Huila y la región que confían en nuestra operación de suministro."
      />
      <section aria-labelledby="cli-t" className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DymKicker n="01">Instituciones</DymKicker>
          <DymTitle id="cli-t" className="text-4xl sm:text-5xl">Nuestros clientes</DymTitle>
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dymClients.map((cl, i) => (
              <Reveal as="li" key={cl.name} delay={(i % 3) * 60} className="flex items-center gap-4 border border-dym-line bg-white p-4">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[2px] border border-dym-line bg-white">
                  {cl.logo ? (
                    <Image src={cl.logo} alt="" width={160} height={160} className="h-full w-full object-contain" />
                  ) : (
                    <span aria-hidden className="h-8 w-1 bg-dym-sky" />
                  )}
                </span>
                <span>
                  <span className="block font-semibold leading-snug text-dym-ink">{cl.name}</span>
                  <span className="block text-sm text-dym-muted">{cl.city}</span>
                </span>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 flex gap-2 text-xs text-dym-muted">
            <Info aria-hidden className="h-4 w-4 shrink-0" /> {dymClientsNote}
          </p>
        </div>
      </section>

      <section aria-labelledby="cob-t" className="border-t border-dym-line py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <DymKicker n="02">Presencia regional</DymKicker>
          <DymTitle id="cob-t" className="text-4xl sm:text-5xl">Cobertura en el Huila</DymTitle>
          <div className="mt-12">
            <DymCoverage clients={dymClients} />
          </div>
        </div>
      </section>

      <section aria-labelledby="mar-t" className="bg-dym-mist py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <DymKicker n="03">Respaldo comercial</DymKicker>
            <DymTitle id="mar-t" className="text-4xl sm:text-5xl">Marcas aliadas</DymTitle>
            <p className="mt-6 text-dym-muted">Insumos médico-quirúrgicos con aliados y marcas reconocidas que respaldan la prestación de los servicios de salud de nuestros clientes.</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {insumos.brands!.map((b) => (
                <li key={b} className="rounded-[3px] border border-dym-line bg-white px-4 py-2 font-[family-name:var(--font-display-dym)] text-lg font-semibold uppercase tracking-wide text-dym-petrol">{b}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-dym-muted">{insumos.brandsNote}</p>
          </div>
          <div>
            <DymKicker n="04">Limpieza y desinfección</DymKicker>
            <DymTitle className="text-4xl sm:text-5xl">Certificaciones de los productos aliados</DymTitle>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {limpieza.certifications!.map((c) => (
                <li key={c.code} className="border-t-[3px] border-dym-lime bg-dym-petrol px-5 py-5 text-white">
                  <p className="font-[family-name:var(--font-display-dym)] text-3xl font-bold">{c.code}</p>
                  <p className="mt-1 text-xs text-white/70">{c.name}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-dym-muted">{limpieza.note}</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-7xl px-4 sm:px-6 lg:px-8">
          <DymButton href="/dym/contacto#cotizacion">Solicitar cotización</DymButton>
        </div>
      </section>
    </>
  );
}
