import type { MetadataRoute } from "next";
import { holding } from "@/config/group";
import { solutions, specialties } from "@/config/content";
import { dymLines } from "@/config/dym";
import { getPublishedPosts, postHref } from "@/server/content";

/** Ecosistema MAXAR: portal + MAXIFARMA + D&M. Solo rutas públicas institucionales. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const mf = (p: string) => `/maxifarma${p}`;
  const paths: [string, number][] = [
    ["/", 1],
    [mf(""), 0.9],
    ["/dym", 0.9],
    ...["/nosotros", "/soluciones", "/especialidades", "/catalogo", "/instituciones", "/cotizar", "/recursos", "/contacto"].map((p) => [mf(p), 0.7] as [string, number]),
    ...solutions.map((s) => [mf(`/soluciones/${s.slug}`), 0.6] as [string, number]),
    ...specialties.map((s) => [mf(`/especialidades/${s.slug}`), 0.6] as [string, number]),
    ["/noticias", 0.7],
    ["/pqrs", 0.4],
    ["/linea-etica", 0.4],
    ...(await getPublishedPosts()).map((p) => [postHref(p), 0.5] as [string, number]),
    ...["/dym/nosotros", "/dym/portafolio", "/dym/clientes", "/dym/contacto"].map((p) => [p, 0.8] as [string, number]),
    ...dymLines.map((l) => [`/dym/portafolio?linea=${l.key}`, 0.6] as [string, number]),
  ];
  return paths.map(([p, priority]) => ({ url: new URL(p, holding.url).toString(), changeFrequency: "monthly", priority }));
}
