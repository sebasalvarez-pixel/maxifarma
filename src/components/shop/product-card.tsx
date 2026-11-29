import Link from "next/link";
import { availabilityOf, formatCop, type Category, type Product } from "@/domain/catalog/types";
import { ProductVisual } from "./product-visual";
import { AddToCartButton } from "./add-to-cart";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const availabilityUi = {
  disponible: { label: "Disponible", cls: "text-success" },
  pocas_unidades: { label: "Pocas unidades", cls: "text-warning" },
  agotado: { label: "Agotado", cls: "text-muted" },
};

export function ProductCard({ product, category, purchasable }: { product: Product; category?: Category; purchasable: boolean }) {
  const a = availabilityOf(product.stock);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white transition-shadow duration-300 hover:shadow-[var(--shadow-lift)]">
      <Link href={`/maxifarma/producto/${product.slug}`} className="relative block" tabIndex={-1} aria-hidden>
        <ProductVisual icon={category?.icon ?? "ShieldPlus"} className="aspect-[4/3] transition-transform duration-500 group-hover:scale-[1.02]" />
        {product.isDemo && (
          <span className="absolute left-3 top-3 rounded bg-warning px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-wider text-white">Demo</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {category && <p className="text-xs font-semibold uppercase tracking-wider text-muted">{category.name}</p>}
        <h3 className="mt-1.5 font-bold leading-snug text-navy">
          <Link href={`/maxifarma/producto/${product.slug}`} className="hover:underline">
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{product.presentation}</p>
        <div className="mt-auto pt-5">
          <div className="flex items-end justify-between gap-3">
            <p className="text-xl font-bold tracking-tight text-ink">{formatCop(product.priceCop)}</p>
            <p className={cn("text-xs font-semibold", availabilityUi[a].cls)}>{availabilityUi[a].label}</p>
          </div>
          <div className="mt-4">
            {purchasable ? (
              <AddToCartButton productId={product.id} disabled={a === "agotado"} size="sm" className="w-full" />
            ) : (
              <ButtonLink href={`/maxifarma/cotizar?producto=${encodeURIComponent(product.sku)}`} size="sm" variant="secondary" className="w-full">
                Consultar disponibilidad
              </ButtonLink>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
