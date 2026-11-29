import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { BadgeCheck, FlaskConical, Info, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { availabilityOf, formatCop } from "@/domain/catalog/types";
import { CLASS_LABELS } from "@/domain/compliance";
import { categoryName, getCategories, getProductBySlug, getRelated, onlinePurchaseEnabled } from "@/server/catalog/repository";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/layout";
import { ButtonLink } from "@/components/ui/button";
import { Notice } from "@/components/ui/card";
import { ProductVisual } from "@/components/shop/product-visual";
import { ProductCard } from "@/components/shop/product-card";
import { AddToCartButton } from "@/components/shop/add-to-cart";
import { PageSkeleton } from "@/components/sections/page-skeleton";

export async function generateMetadata({ params }: PageProps<"/maxifarma/producto/[slug]">): Promise<Metadata> {
  const p = getProductBySlug((await params).slug);
  if (!p) return { title: "Producto no encontrado", robots: { index: false } };
  return {
    title: p.name,
    description: `${p.name} — ${p.presentation}.`,
    alternates: { canonical: `/maxifarma/producto/${p.slug}` },
    // Los productos demo nunca se indexan.
    robots: p.isDemo ? { index: false, follow: false } : undefined,
  };
}

async function ProductDetail({ params }: { params: PageProps<"/maxifarma/producto/[slug]">["params"] }) {
  const p = getProductBySlug((await params).slug);
  if (!p) notFound();
  const category = getCategories().find((c) => c.slug === p.categorySlug);
  const a = availabilityOf(p.stock);
  const purchasable = onlinePurchaseEnabled();
  const related = getRelated(p);

  return (
    <>
      <Container className="py-8 lg:py-10">
        <Breadcrumbs items={[{ label: "Productos", href: "/maxifarma/catalogo" }, { label: categoryName(p.categorySlug), href: `/maxifarma/catalogo?categoria=${p.categorySlug}` }, { label: p.name }]} />
        {p.isDemo && (
          <Notice tone="warning" title="Producto de demostración — no se comercializa" icon={<FlaskConical className="h-5 w-5" />} className="mt-6">
            Ficha de ejemplo para revisar el diseño. Los datos reales (fotografía autorizada, registro sanitario, precio) se cargarán tras su
            validación.
          </Notice>
        )}

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <ProductVisual icon={category?.icon ?? "ShieldPlus"} large className="aspect-square rounded-[var(--radius-card)] border border-line" />

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-muted">{categoryName(p.categorySlug)}</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-navy sm:text-4xl">{p.name}</h1>
            <p className="mt-2 text-lg text-muted">{p.presentation}</p>

            <div className="mt-6 flex items-baseline gap-4 border-y border-line py-5">
              <p className="text-3xl font-bold text-ink">{formatCop(p.priceCop)}</p>
              <p className="text-sm text-muted">IVA según régimen aplicable</p>
            </div>

            <p className={`mt-5 flex items-center gap-2 text-sm font-semibold ${a === "agotado" ? "text-muted" : a === "pocas_unidades" ? "text-warning" : "text-success"}`}>
              <PackageCheck aria-hidden className="h-5 w-5" />
              {a === "agotado" ? "Agotado temporalmente" : a === "pocas_unidades" ? `Pocas unidades (${p.stock})` : "Disponible"}
            </p>

            <div className="mt-6">
              {purchasable ? (
                <AddToCartButton productId={p.id} disabled={a === "agotado"} size="lg" withQty maxQty={p.stock} />
              ) : (
                <ButtonLink href={`/maxifarma/cotizar?producto=${encodeURIComponent(p.sku)}`} size="lg" className="w-full sm:w-auto">
                  Consultar disponibilidad
                </ButtonLink>
              )}
            </div>

            <ul className="mt-8 space-y-3 text-[0.9375rem] text-ink/85">
              <li className="flex items-center gap-3">
                <Truck aria-hidden className="h-5 w-5 text-navy" /> Envío: el costo se calcula según la ciudad de entrega.
              </li>
              <li className="flex items-center gap-3">
                <ShieldCheck aria-hidden className="h-5 w-5 text-navy" /> Producto revisado por dirección técnica antes de su publicación.
              </li>
            </ul>

            <dl className="mt-10 divide-y divide-line rounded-[var(--radius-card)] border border-line text-sm">
              {[
                ["Código (SKU)", p.sku],
                ["Proveedor / laboratorio", p.laboratory],
                ["Registro sanitario", p.sanitaryRegistration ?? "—"],
                ["Clasificación", CLASS_LABELS[p.regulatoryClass].label],
                ["Almacenamiento", p.storage ?? "—"],
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[10rem_1fr] gap-4 px-5 py-3">
                  <dt className="text-muted">{k}</dt>
                  <dd className="font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <h2 className="font-bold text-navy">Descripción</h2>
              <p className="mt-2 leading-relaxed text-muted">{p.description}</p>
            </div>
            <p className="mt-6 flex gap-2 text-xs leading-relaxed text-muted">
              <Info aria-hidden className="h-4 w-4 shrink-0" /> La información de esta ficha no reemplaza la orientación de un profesional de la salud.
            </p>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="border-t border-line bg-ice py-14">
          <Container>
            <h2 id="relacionados" className="flex items-center gap-2 text-2xl font-bold text-navy">
              <BadgeCheck aria-hidden className="h-6 w-6" /> Productos relacionados
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.id}>
                  <ProductCard product={r} category={category} purchasable={purchasable} />
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}

export default function ProductPage({ params }: PageProps<"/maxifarma/producto/[slug]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}
