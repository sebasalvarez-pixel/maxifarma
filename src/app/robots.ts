import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** Hasta que NEXT_PUBLIC_ALLOW_INDEXING=true (dominio y contenido aprobados), se bloquea la indexación. */
export default function robots(): MetadataRoute.Robots {
  if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "true") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api", "/maxifarma/mi-cuenta", "/checkout", "/maxifarma/carrito"] },
    sitemap: new URL("/sitemap.xml", site.url).toString(),
  };
}
