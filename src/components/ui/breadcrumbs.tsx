import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, dark, home = { label: "Inicio", href: "/maxifarma" } }: { items: Crumb[]; dark?: boolean; home?: Crumb }) {
  const all: Crumb[] = [home, ...items];
  return (
    <>
      <nav aria-label="Ruta de navegación">
        <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${dark ? "text-white/70" : "text-muted"}`}>
          {all.map((c, i) => {
            const last = i === all.length - 1;
            return (
              <li key={c.label} className="flex items-center gap-1.5">
                {c.href && !last ? (
                  <Link href={c.href} className={`underline-offset-4 hover:underline ${dark ? "hover:text-white" : "hover:text-navy"}`}>
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className={dark ? "text-white" : "text-navy font-medium"}>
                    {c.label}
                  </span>
                )}
                {!last && <ChevronRight aria-hidden className="h-3.5 w-3.5 opacity-60" />}
              </li>
            );
          })}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            ...(c.href ? { item: new URL(c.href, site.url).toString() } : {}),
          })),
        }}
      />
    </>
  );
}
