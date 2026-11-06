"use client";

import { useEffect, useState } from "react";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "./cart-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AddToCartButton({
  productId,
  disabled,
  size = "md",
  className,
  withQty,
  maxQty = 99,
}: {
  productId: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  withQty?: boolean;
  maxQty?: number;
}) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  if (disabled) {
    return (
      <Button size={size} variant="secondary" disabled className={className}>
        Agotado
      </Button>
    );
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {withQty && (
        <label className="flex items-center">
          <span className="sr-only">Cantidad</span>
          <select
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="h-12 rounded-lg border border-line bg-white px-3 text-[0.9375rem] font-semibold text-ink focus:border-navy focus:outline-none focus:ring-4 focus:ring-navy/10"
          >
            {Array.from({ length: Math.min(maxQty, 10) }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      )}
      <Button
        size={size}
        onClick={() => {
          add(productId, qty);
          setAdded(true);
        }}
        className={cn("flex-1", added && "bg-success hover:bg-success")}
        aria-live="polite"
      >
        {added ? (
          <>
            <Check aria-hidden className="h-4 w-4" /> Agregado
          </>
        ) : (
          <>
            <ShoppingCart aria-hidden className="h-4 w-4" /> Agregar al carrito
          </>
        )}
      </Button>
    </div>
  );
}
