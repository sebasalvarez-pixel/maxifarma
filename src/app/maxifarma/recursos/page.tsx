import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Newspaper } from "lucide-react";
import { getPublishedPosts, POST_CATEGORIES } from "@/server/content";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { Section } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Recursos",
  description: "Noticias institucionales, tecnología de la salud y contenido educativo revisado de MAXIFARMA.",
  alternates: { canonical: "/maxifarma/recursos" },
};

const dateFmt = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" });

export default async function RecursosPage() {
  const posts = await getPublishedPosts(["maxifarma"]);
  return (
    <>
      <PageHero
        eyebrow="Recursos"
        title="Centro de contenidos."
        intro="Información institucional y educativa, revisada antes de publicarse. Sin recomendaciones médicas ni promoción de medicamentos formulados."
        crumbs={[{ label: "Recursos" }]}
      />
      <Section>
        {posts.length === 0 ? (
          <div className="flex flex-col items-center rounded-xl border border-dashed border-navy/20 bg-ice px-6 py-20 text-center">
            <Newspaper aria-hidden className="h-12 w-12 text-navy/40" strokeWidth={1.25} />
            <h2 className="mt-5 text-xl font-bold text-navy">Aún no hay publicaciones</h2>
            <p className="mt-2 max-w-md text-muted">Los primeros contenidos se publicarán cuando el equipo de MAXIFARMA los apruebe.</p>
          </div>
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 70}>
                <Link href={`/maxifarma/recursos/${p.slug}`} className="group flex h-full flex-col rounded-[var(--radius-card)] border border-line bg-white p-6 transition-shadow hover:shadow-[var(--shadow-lift)]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">{POST_CATEGORIES[p.category] ?? p.category}</p>
                  <h2 className="mt-3 text-lg font-bold leading-snug text-navy group-hover:underline">{p.title}</h2>
                  {p.excerpt && <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-muted">{p.excerpt}</p>}
                  <p className="mt-5 flex items-center justify-between text-sm text-muted">
                    <time dateTime={p.published_at}>{dateFmt.format(new Date(p.published_at))}</time>
                    <ArrowUpRight aria-hidden className="h-4 w-4 text-navy" />
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>
        )}
      </Section>
      <CtaBand />
    </>
  );
}
