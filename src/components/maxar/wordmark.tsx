import { cn } from "@/lib/utils";

/**
 * Marca tipográfica PROVISIONAL de MAXAR Holding Group. Debe reemplazarse por
 * el logotipo oficial (no disponible durante el desarrollo).
 */
export function MaxarWordmark({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  return (
    <span className={cn("inline-flex flex-col leading-none", tone === "light" ? "text-mx-ivory" : "text-mx-ink", className)}>
      <span className="font-[family-name:var(--font-display-maxar)] text-[1.6em] font-semibold tracking-[0.18em]">MAXAR</span>
      <span className={cn("mt-1 text-[0.55em] font-semibold uppercase tracking-[0.42em]", tone === "light" ? "text-mx-bronze" : "text-mx-bronze-ink")}>Holding Group</span>
    </span>
  );
}
