"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

/** Niveles de tamaño de texto (porcentaje del tamaño raíz). */
export const TEXT_SIZES = ["100%", "112.5%", "125%"] as const;
export const TEXT_SIZE_KEY = "mx-text-size";

/** Se ejecuta en <head> antes del primer pintado (ver app/layout.tsx). */
export const textSizeBootScript = `try{var s=localStorage.getItem("${TEXT_SIZE_KEY}");if(${JSON.stringify(TEXT_SIZES)}.indexOf(s)>0)document.documentElement.style.fontSize=s}catch(e){}`;

const listeners = new Set<() => void>();
const read = () => {
  const i = TEXT_SIZES.indexOf(document.documentElement.style.fontSize as (typeof TEXT_SIZES)[number]);
  return i < 0 ? 0 : i;
};
const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};
const apply = (i: number) => {
  const v = TEXT_SIZES[Math.max(0, Math.min(TEXT_SIZES.length - 1, i))];
  document.documentElement.style.fontSize = v === "100%" ? "" : v;
  try {
    if (v === "100%") localStorage.removeItem(TEXT_SIZE_KEY);
    else localStorage.setItem(TEXT_SIZE_KEY, v);
  } catch {
    /* sin almacenamiento: el ajuste dura solo esta visita */
  }
  listeners.forEach((l) => l());
};

/** Control A− / A / A+ para aumentar o reducir el tamaño del texto del sitio. */
export function TextSizeControl({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const level = useSyncExternalStore(subscribe, read, () => 0);
  const dark = tone === "dark";
  const btn = cn(
    "inline-flex h-7 min-w-7 items-center justify-center rounded px-1.5 font-semibold leading-none transition-colors disabled:cursor-not-allowed disabled:opacity-40",
    dark ? "hover:bg-white/10 hover:text-white" : "hover:bg-black/5 hover:text-ink",
  );
  return (
    <div role="group" aria-label="Tamaño del texto" className={cn("inline-flex items-center gap-0.5", className)}>
      <button type="button" className={cn(btn, "text-[0.75rem]")} onClick={() => apply(level - 1)} disabled={level === 0} aria-label="Reducir tamaño del texto">
        A−
      </button>
      <button type="button" className={cn(btn, "text-[0.8125rem]")} onClick={() => apply(0)} aria-pressed={level === 0} aria-label="Tamaño de texto normal">
        A
      </button>
      <button type="button" className={cn(btn, "text-[0.9375rem]")} onClick={() => apply(level + 1)} disabled={level === TEXT_SIZES.length - 1} aria-label="Aumentar tamaño del texto">
        A+
      </button>
    </div>
  );
}
