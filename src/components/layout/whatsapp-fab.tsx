"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronRight, X } from "lucide-react";
import { whatsappUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

export interface FabService {
  label: string;
  message: string;
  number: string;
  hint?: string;
}

const WaIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={cn("fill-current", className)}>
    <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.59 2 2.15 6.44 2.15 11.9c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.44 9.9-9.9 0-2.65-1.03-5.13-2.9-7.02Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.23 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.13.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
  </svg>
);

/**
 * Botón flotante de WhatsApp. Con varios servicios abre un menú para elegir el
 * motivo (mensaje y línea contextual); con uno solo abre el chat directamente.
 */
export function WhatsAppFab({ services, title = "¿En qué podemos ayudarle?", number, message }: { services?: FabService[]; title?: string; number?: string; message?: string }) {
  const list = services ?? (number ? [{ label: "WhatsApp", message: message ?? "Hola, quisiera recibir información.", number }] : []);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
  }, [open]);

  if (list.length === 0) return null;
  const btn =
    "inline-flex h-14 items-center gap-2 rounded-xl bg-[#1f7a4d] px-4 text-white shadow-[0_12px_30px_-10px_rgb(0_0_0/0.45)] transition-colors hover:bg-[#186640] sm:pr-5";

  if (list.length === 1)
    return (
      <a href={whatsappUrl(list[0].message, list[0].number)} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp (se abre en una nueva pestaña)" className={cn("fixed bottom-5 right-5 z-40 sm:bottom-7 sm:right-7", btn)}>
        <WaIcon className="h-6 w-6" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </a>
    );

  return (
    <div ref={ref} className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <div
        id="wa-menu"
        role="menu"
        aria-label={title}
        hidden={!open}
        className="w-72 overflow-hidden rounded-xl bg-white text-[#182238] shadow-[0_24px_48px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/5 motion-safe:animate-fade-up"
      >
        <p className="bg-[#1f7a4d] px-4 py-3 text-sm font-semibold text-white">{title}</p>
        <ul className="py-1">
          {list.map((s) => (
            <li key={s.label} role="none">
              <a
                role="menuitem"
                href={whatsappUrl(s.message, s.number)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between gap-3 px-4 py-3 text-sm hover:bg-[#f2f6f4] focus-visible:bg-[#f2f6f4]"
              >
                <span>
                  <span className="block font-semibold">{s.label}</span>
                  {s.hint && <span className="block text-xs text-[#5b687d]">{s.hint}</span>}
                </span>
                <ChevronRight aria-hidden className="h-4 w-4 text-[#1f7a4d]" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="wa-menu" aria-label={open ? "Cerrar menú de WhatsApp" : "Escribir por WhatsApp: elegir motivo"} className={btn}>
        {open ? <X aria-hidden className="h-6 w-6" /> : <WaIcon className="h-6 w-6" />}
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
