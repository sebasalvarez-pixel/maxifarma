import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, FileCheck2, ShieldCheck } from "lucide-react";
import { REQUEST_TYPES, type RequestType } from "@/server/contact/schema";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/forms/contact-form";
import { Section } from "@/components/ui/layout";

export const metadata: Metadata = {
  title: "Solicitar cotización institucional",
  description: "Solicite una cotización o registre su institución ante MAXIFARMA INC SAS.",
  alternates: { canonical: "/maxifarma/cotizar" },
};

async function QuoteForm({ searchParams }: { searchParams: PageProps<"/maxifarma/cotizar">["searchParams"] }) {
  const sp = await searchParams;
  const tipo = sp.tipo;
  const sku = typeof sp.producto === "string" ? sp.producto.replace(/[^\w-]/g, "").slice(0, 40) : "";
  const t = typeof tipo === "string" && tipo in REQUEST_TYPES && tipo !== "contacto" ? (tipo as RequestType) : "cotizacion";
  return (
    <ContactForm
      key={`${t}-${sku}`}
      defaultType={t}
      institutional
      defaultMessage={sku ? `Quisiera consultar disponibilidad y condiciones del producto con código ${sku}.` : undefined}
    />
  );
}

export default function CotizarPage({ searchParams }: PageProps<"/maxifarma/cotizar">) {
  return (
    <>
      <PageHero
        eyebrow="Instituciones"
        title="Solicitar cotización institucional."
        intro="Cuéntenos qué necesita su institución. Un asesor revisará la disponibilidad y las condiciones aplicables."
        crumbs={[{ label: "Instituciones", href: "/maxifarma/instituciones" }, { label: "Cotizar" }]}
      />
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.4fr_0.6fr]">
          <div className="rounded-xl border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-10">
            <Suspense fallback={<div className="h-[38rem] animate-pulse rounded-xl bg-ice" aria-label="Cargando formulario" />}>
              <QuoteForm searchParams={searchParams} />
            </Suspense>
          </div>
          <aside className="space-y-6">
            {[
              { icon: FileCheck2, title: "Información útil", text: "Indique referencias, presentación, cantidades estimadas y ciudad de entrega." },
              { icon: Clock, title: "Respuesta", text: "Un asesor revisará su solicitud y se comunicará por el medio indicado." },
              { icon: ShieldCheck, title: "Datos protegidos", text: "No incluya datos de pacientes ni fórmulas médicas en este formulario." },
            ].map((i) => (
              <div key={i.title} className="flex gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ice text-navy ring-1 ring-line">
                  <i.icon aria-hidden className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-bold text-navy">{i.title}</h2>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{i.text}</p>
                </div>
              </div>
            ))}
          </aside>
        </div>
      </Section>
    </>
  );
}
