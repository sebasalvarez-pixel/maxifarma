import { Accessibility, Baby, Bandage, ShieldPlus, Sparkles, Stethoscope } from "lucide-react";
import type { CategoryIcon } from "@/domain/catalog/types";
import { cn } from "@/lib/utils";

const icons = { Accessibility, Baby, Bandage, ShieldPlus, Sparkles, Stethoscope };

/**
 * Marcador visual mientras no existan fotografías autorizadas (cara frontal del
 * empaque). En Fase 3 se reemplaza por `product_media`.
 */
export function ProductVisual({ icon, className, large }: { icon: CategoryIcon; className?: string; large?: boolean }) {
  const I = icons[icon];
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-ice", className)} aria-hidden>
      <div className="bg-grid absolute inset-0 opacity-60" />
      <I className={cn("relative text-navy/35", large ? "h-24 w-24" : "h-12 w-12")} strokeWidth={1.25} />
    </div>
  );
}
