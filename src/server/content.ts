import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { anon, isDatabaseAvailable } from "@/server/db";

export interface PublicPost { slug: string; title: string; excerpt: string; body: string; category: string; published_at: string; seo_title: string | null; seo_description: string | null }
export interface PublicBanner { id: string; title: string; body: string | null; cta_label: string | null; cta_href: string | null; placement: string }

export const POST_CATEGORIES: Record<string, string> = {
  noticias: "Noticias institucionales",
  innovacion: "Innovación farmacéutica",
  tecnologia: "Tecnología de la salud",
  compania: "Actualizaciones de la compañía",
  educacion: "Contenido educativo",
};

/** Solo artículos publicados (RLS como anónimo). Cache invalidada al guardar en /admin. */
export async function getPublishedPosts(): Promise<PublicPost[]> {
  "use cache";
  cacheTag("posts");
  cacheLife("hours");
  if (!isDatabaseAvailable()) return [];
  try {
    return await anon((tx) =>
      tx.query<PublicPost>(
        "select slug, title, excerpt, body, category, published_at::text, seo_title, seo_description from public.blog_posts where status = 'publicado' order by published_at desc limit 100",
      ),
    );
  } catch {
    return [];
  }
}

export async function getPublishedPost(slug: string) {
  return (await getPublishedPosts()).find((p) => p.slug === slug) ?? null;
}

/** Banners vigentes; la vigencia se evalúa en la consulta (RLS). Caché corta para respetar fechas. */
export async function getLiveBanners(placement: string): Promise<PublicBanner[]> {
  "use cache";
  cacheTag("banners");
  cacheLife("minutes");
  if (!isDatabaseAvailable()) return [];
  try {
    return await anon((tx) =>
      tx.query<PublicBanner>(
        "select id, title, body, cta_label, cta_href, placement from public.cms_banners where placement = $1 order by priority desc, updated_at desc limit 3",
        [placement],
      ),
    );
  } catch {
    return [];
  }
}
