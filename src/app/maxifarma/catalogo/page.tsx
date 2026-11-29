import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, ChevronRight, FlaskConical, PackageSearch, Search, ShieldCheck } from "lucide-react";
import { CLASS_LABELS, REGULATORY_CLASSES } from "@/domain/compliance";
import {
  getCategories,
  isDemoCatalog,
  onlinePurchaseEnabled,
  searchProducts,
  type SortKey,
} from "@/server/catalog/repository";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/card";
import { ProductCard } from "@/components/shop/product-card";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Productos",
  description: "Tienda de MAXIFARMA: productos de salud autorizados, con precios en COP y disponibilidad en línea.",
  alternates: { canonical: "/maxifarma/catalogo" },
};

const SORTS: { value: SortKey; label: string }[] = [
  { value: "relevancia", label: "Relevancia" },
  { value: "precio-asc", label: "Menor precio" },
  { value: "precio-desc", label: "Mayor precio" },
  { value: "nombre", label: "Nombre (A–Z)" },
];

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);

function hrefWith(sp: SP, patch: Record<string, string | undefined>) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries({ ...Object.fromEntries(Object.entries(sp).map(([k, v]) => [k, one(v)])), ...patch })) {
    if (v) params.set(k, v);
  }
  const q = params.toString();
  return `/maxifarma/catalogo${q ? `?${q}` : ""}`;
}

async function Results({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = one(sp.q)?.slice(0, 80);
  const category = one(sp.categoria);
  const sort = (SORTS.find((s) => s.value === one(sp.orden))?.value ?? "relevancia") as SortKey;
  const inStock = one(sp.disponibles) === "1";
  const page = Number(one(sp.pagina) ?? 1) || 1;

  const categories = getCategories();
  const res = searchProducts({ q, category, sort, page, inStock });
  const purchasable = onlinePurchaseEnabled();
  const catBySlug = new Map(categories.map((c) => [c.slug, c]));

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[15rem_1fr]">
      {/* Categorías */}
      <nav aria-label="Categorías" className="min-w-0">
        <h2 className="hidden text-xs font-bold uppercase tracking-[0.14em] text-muted lg:block">Categorías</h2>
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:mt-4 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:px-0">
          {[{ slug: undefined, name: "Todos los productos" }, ...categories].map((c) => {
            const active = c.slug === category;
            return (
              <li key={c.name} className="shrink-0">
                <Link
                  href={hrefWith(sp, { categoria: c.slug, pagina: undefined })}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold transition-colors lg:border-transparent lg:py-2.5",
                    active ? "border-navy bg-navy text-white" : "border-line text-ink/80 hover:bg-ice hover:text-navy",
                  )}
                >
                  {c.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="min-w-0">
        {/* Barra de herramientas (GET: funciona sin JavaScript) */}
        <form action="/maxifarma/catalogo" method="get" className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-line bg-white p-3 sm:flex-row sm:items-center">
          {category && <input type="hidden" name="categoria" value={category} />}
          <label className="relative flex-1">
            <span className="sr-only">Buscar productos</span>
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Buscar por nombre o código"
              className="h-11 w-full rounded-lg border border-line bg-ice/60 pl-10 pr-3 text-[0.9375rem] focus:border-navy focus:bg-white focus:outline-none focus:ring-4 focus:ring-navy/10"
            />
          </label>
          <label className="flex items-center gap-2 text-sm text-muted">
            <span className="whitespace-nowrap">Ordenar</span>
            <select name="orden" defaultValue={sort} className="h-11 rounded-lg border border-line bg-white px-3 text-sm font-semibold text-ink focus:border-navy focus:outline-none">
              {SORTS.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 whitespace-nowrap text-sm font-medium text-ink">
            <input type="checkbox" name="disponibles" value="1" defaultChecked={inStock} className="h-4 w-4 accent-navy" /> Solo disponibles
          </label>
          <button type="submit" className="h-11 rounded-lg bg-navy px-5 text-sm font-semibold text-white hover:bg-navy-deep">
            Aplicar
          </button>
        </form>

        <p className="mt-6 text-sm text-muted" aria-live="polite">
          {res.total === 0 ? "Sin resultados" : `${res.total} producto${res.total === 1 ? "" : "s"}`}
          {q && (
            <>
              {" "}
              para <span className="font-semibold text-ink">“{q}”</span> ·{" "}
              <Link href={hrefWith(sp, { q: undefined, pagina: undefined })} className="font-semibold text-navy underline">
                limpiar búsqueda
              </Link>
            </>
          )}
        </p>

        {res.items.length > 0 ? (
          <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {res.items.map((p) => (
              <li key={p.id}>
                <ProductCard product={p} category={catBySlug.get(p.categorySlug)} purchasable={purchasable} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 flex flex-col items-center rounded-[var(--radius-card)] border border-dashed border-navy/20 bg-ice px-6 py-16 text-center">
            <PackageSearch aria-hidden className="h-12 w-12 text-navy/40" strokeWidth={1.25} />
            <h2 className="mt-4 text-lg font-bold text-navy">
              {categories.length === 0 ? "Estamos cargando nuestro catálogo" : "No encontramos productos con esos criterios"}
            </h2>
            <p className="mt-2 max-w-md text-muted">
              {categories.length === 0
                ? "Muy pronto podrá comprar en línea. Mientras tanto, consulte disponibilidad con un asesor."
                : "Pruebe con otro término o revise otra categoría. También puede consultar con un asesor."}
            </p>
            <ButtonLink href="/maxifarma/cotizar" variant="secondary" className="mt-6">
              Consultar disponibilidad
            </ButtonLink>
          </div>
        )}

        {res.pages > 1 && (
          <nav aria-label="Paginación" className="mt-10 flex items-center justify-center gap-2">
            <Link
              href={hrefWith(sp, { pagina: String(res.page - 1) })}
              aria-disabled={res.page === 1}
              className={cn("inline-flex h-10 items-center gap-1 rounded-lg border border-line px-3 text-sm font-semibold text-navy hover:bg-ice", res.page === 1 && "pointer-events-none opacity-40")}
            >
              <ChevronLeft aria-hidden className="h-4 w-4" /> Anterior
            </Link>
            {Array.from({ length: res.pages }, (_, i) => i + 1).map((n) => (
              <Link
                key={n}
                href={hrefWith(sp, { pagina: String(n) })}
                aria-current={n === res.page ? "page" : undefined}
                className={cn("inline-flex h-10 w-10 items-center justify-center rounded-lg text-sm font-semibold", n === res.page ? "bg-navy text-white" : "text-navy hover:bg-ice")}
              >
                {n}
              </Link>
            ))}
            <Link
              href={hrefWith(sp, { pagina: String(res.page + 1) })}
              aria-disabled={res.page === res.pages}
              className={cn("inline-flex h-10 items-center gap-1 rounded-lg border border-line px-3 text-sm font-semibold text-navy hover:bg-ice", res.page === res.pages && "pointer-events-none opacity-40")}
            >
              Siguiente <ChevronRight aria-hidden className="h-4 w-4" />
            </Link>
          </nav>
        )}
      </div>
    </div>
  );
}

function ResultsSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[15rem_1fr]" aria-busy="true" aria-label="Cargando productos">
      <div className="hidden space-y-2 lg:block">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-9 rounded-lg bg-ice motion-safe:animate-pulse" />
        ))}
      </div>
      <div>
        <div className="h-[4.25rem] rounded-[var(--radius-card)] bg-ice motion-safe:animate-pulse" />
        <div className="mt-11 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-[24rem] rounded-[var(--radius-card)] bg-ice motion-safe:animate-pulse" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CatalogoPage({ searchParams }: PageProps<"/maxifarma/catalogo">) {
  const demo = isDemoCatalog();
  return (
    <>
      <section className="on-dark border-b border-white/10 bg-navy text-white">
        <Container className="py-10 lg:py-12">
          <Breadcrumbs items={[{ label: "Productos" }]} dark />
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Productos</h1>
              <p className="mt-2 max-w-2xl text-white/75">Productos de salud autorizados, con precios en pesos colombianos y disponibilidad actualizada.</p>
            </div>
            <ButtonLink href="/maxifarma/instituciones" variant="outline-light" size="sm">
              ¿Compra institucional? Solicite condiciones
            </ButtonLink>
          </div>
        </Container>
      </section>

      <Container className="py-10 lg:py-14">
        {demo && (
          <Notice tone="warning" title="Catálogo de demostración" icon={<FlaskConical className="h-5 w-5" />} className="mb-10">
            Los productos marcados “DEMO” son ejemplos para revisar el diseño y el funcionamiento de la tienda. No se comercializan y se
            reemplazarán por el catálogo real verificado.
          </Notice>
        )}
        <Suspense fallback={<ResultsSkeleton />}>
          <Results searchParams={searchParams} />
        </Suspense>

        <details className="group mt-16 rounded-[var(--radius-card)] border border-line bg-ice p-6">
          <summary className="flex cursor-pointer list-none items-center gap-3 font-semibold text-navy">
            <ShieldCheck aria-hidden className="h-5 w-5" /> ¿Por qué algunos productos no aparecen en la tienda?
            <span className="ml-auto text-sm text-muted group-open:hidden">Ver más</span>
          </summary>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">
            Cada referencia se clasifica y la revisa dirección técnica antes de publicarse. Los medicamentos de venta bajo fórmula médica no
            se promocionan ni se venden sin validación profesional, y los productos de canal institucional solo están disponibles para
            organizaciones registradas.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {REGULATORY_CLASSES.map((c) => (
              <li key={c} className="rounded-lg border border-line bg-white p-4">
                <p className="text-sm font-semibold text-ink">{CLASS_LABELS[c].label}</p>
                <p className="mt-1 text-sm text-muted">{CLASS_LABELS[c].description}</p>
              </li>
            ))}
          </ul>
        </details>
      </Container>
    </>
  );
}
