import { cn } from "@/lib/utils";

/**
 * Trazo de pulso decorativo inspirado en el ECG del isotipo (no es el logo).
 * Se dibuja con stroke-dashoffset; con movimiento reducido aparece completo.
 */
export function PulseLine({ className, animated = true }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 600 120" fill="none" aria-hidden className={cn("w-full", className)} preserveAspectRatio="none">
      <path
        d="M0 70 H180 L205 34 L238 92 L272 18 L305 70 H600"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray={1}
        className={animated ? "animate-pulse-draw" : undefined}
      />
    </svg>
  );
}
