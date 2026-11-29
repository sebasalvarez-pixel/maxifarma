import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Info } from "lucide-react";
import { getPublishedPost, POST_CATEGORIES } from "@/server/content";
import { PageHero } from "@/components/sections/page-hero";
import { PageSkeleton } from "@/components/sections/page-skeleton";
import { Section } from "@/components/ui/layout";
import { Notice } from "@/components/ui/card";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/config/site";

export async function generateMetadata({ params }: PageProps<"/maxifarma/recursos/[slug]">): Promise<Metadata> {
  const p = await getPublishedPost((await params).slug, ["maxifarma"]);
  if (!p) return { title: "Artículo no encontrado", robots: { index: false } };
  return {
    title: p.seo_title || p.title,
    description: p.seo_description || p.excerpt,
    alternates: { canonical: `/maxifarma/recursos/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.published_at },
  };
}

/** Render seguro: texto plano con párrafos y subtítulos (##). Sin HTML del usuario. */
function Body({ text }: { text: string }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-ink/85">
      {text.split(/\n\s*\n/).map((block, i) =>
        block.startsWith("## ") ? (
          <h2 key={i} className="!mt-10 text-2xl font-bold text-navy">{block.slice(3).trim()}</h2>
        ) : (
          <p key={i} className="whitespace-pre-line">{block.trim()}</p>
        ),
      )}
    </div>
  );
}

async function Article({ params }: { params: PageProps<"/maxifarma/recursos/[slug]">["params"] }) {
  const p = await getPublishedPost((await params).slug, ["maxifarma"]);
  if (!p) notFound();
  const date = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(new Date(p.published_at));
  return (
    <>
      <PageHero eyebrow={POST_CATEGORIES[p.category] ?? "Recursos"} title={p.title} intro={p.excerpt} crumbs={[{ label: "Recursos", href: "/maxifarma/recursos" }, { label: p.title }]} />
      <Section>
        <article className="mx-auto max-w-2xl">
          <p className="mb-10 text-sm text-muted">Publicado el <time dateTime={p.published_at}>{date}</time></p>
          <Body text={p.body} />
          <Notice title="Contenido informativo" icon={<Info className="h-5 w-5" />} className="mt-14">
            Este artículo no reemplaza la orientación de un profesional de la salud.
          </Notice>
        </article>
      </Section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          datePublished: p.published_at,
          publisher: { "@type": "Organization", name: site.legalName },
        }}
      />
    </>
  );
}

export default function ArticlePage({ params }: PageProps<"/maxifarma/recursos/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Article params={params} />
    </Suspense>
  );
}
