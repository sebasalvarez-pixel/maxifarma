import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { solutions, specialties } from "@/config/content";
import { getPublishedPosts } from "@/server/content";

/** Solo rutas institucionales. Las fichas Rx nunca entran al sitemap (Fase 3). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    "/",
    "/nosotros",
    "/soluciones",
    ...solutions.map((s) => `/soluciones/${s.slug}`),
    "/especialidades",
    ...specialties.map((s) => `/especialidades/${s.slug}`),
    "/catalogo",
    "/instituciones",
    "/cotizar",
    "/recursos",
    "/contacto",
    ...(await getPublishedPosts()).map((p) => `/recursos/${p.slug}`),
  ];
  return paths.map((p) => ({ url: new URL(p, site.url).toString(), changeFrequency: "monthly", priority: p === "/" ? 1 : 0.7 }));
}
