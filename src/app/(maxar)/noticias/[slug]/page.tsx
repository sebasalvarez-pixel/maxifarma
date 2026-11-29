import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPublishedPost, POST_BRANDS, POST_CATEGORIES } from "@/server/content";
import { JsonLd } from "@/components/seo/json-ld";
import { holding } from "@/config/group";

const BRANDS = ["maxar", "dym"] as const;

export async function generateMetadata({ params }: PageProps<"/noticias/[slug]">): Promise<Metadata> {
  const p = await getPublishedPost((await params).slug, [...BRANDS]);
  if (!p) return { title: "Noticia no encontrada", robots: { index: false } };
  return {
    title: p.seo_title || p.title,
    description: p.seo_description || p.excerpt,
    alternates: { canonical: `/noticias/${p.slug}` },
    openGraph: { type: "article", title: p.title, description: p.excerpt, publishedTime: p.published_at },
  };
}

/** Render seguro: texto plano con párrafos y subtítulos (##). Sin HTML del usuario. */
function Body({ text }: { text: string }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-mx-text">
      {text.split(/\n\s*\n/).map((block, i) =>
        block.startsWith("## ") ? (
          <h2 key={i} className="!mt-10 font-[family-name:var(--font-display-maxar)] text-2xl font-semibold text-mx-ink">{block.slice(3).trim()}</h2>
        ) : (
          <p key={i} className="whitespace-pre-line">{block.trim()}</p>
        ),
      )}
    </div>
  );
}

async function Article({ params }: { params: PageProps<"/noticias/[slug]">["params"] }) {
  const p = await getPublishedPost((await params).slug, [...BRANDS]);
  if (!p) notFound();
  const date = new Intl.DateTimeFormat("es-CO", { dateStyle: "long", timeZone: "America/Bogota" }).format(new Date(p.published_at));
  return (
    <article className="mx-auto max-w-2xl">
      <Link href="/noticias" className="inline-flex items-center gap-2 text-sm font-semibold text-mx-muted hover:text-mx-ink">
        <ArrowLeft aria-hidden className="h-4 w-4" /> Noticias
      </Link>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.24em] text-mx-bronze-ink">
        {POST_BRANDS[p.brand]} · {POST_CATEGORIES[p.category] ?? p.category}
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-display-maxar)] text-4xl font-semibold tracking-[-0.03em] text-mx-ink [overflow-wrap:anywhere] sm:text-5xl">{p.title}</h1>
      {p.excerpt && <p className="mt-5 text-xl leading-relaxed text-mx-muted">{p.excerpt}</p>}
      <p className="mb-10 mt-6 border-b border-mx-stone pb-6 text-sm text-mx-muted">Publicado el <time dateTime={p.published_at}>{date}</time></p>
      <Body text={p.body} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: p.title,
          datePublished: p.published_at,
          publisher: { "@type": "Organization", name: holding.name },
        }}
      />
    </article>
  );
}

export default function NoticiaPage({ params }: PageProps<"/noticias/[slug]">) {
  return (
    <div className="px-5 pb-24 pt-32 sm:px-8 lg:pt-36">
      <Suspense fallback={<div className="mx-auto h-96 max-w-2xl animate-pulse rounded bg-mx-ivory" aria-busy="true" />}>
        <Article params={params} />
      </Suspense>
    </div>
  );
}
