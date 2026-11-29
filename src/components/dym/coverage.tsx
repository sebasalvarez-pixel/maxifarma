"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import type { DymClient } from "@/config/dym";
import { mapsEmbedUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

/**
 * Cobertura en el Huila: municipios donde están las instituciones clientes
 * listadas en el brochure. Al elegir un municipio, el mapa se centra en él.
 */
export function DymCoverage({ clients }: { clients: DymClient[] }) {
  const byCity = new Map<string, string[]>();
  for (const c of clients) if (c.city !== "Huila") byCity.set(c.city, [...(byCity.get(c.city) ?? []), c.name]);
  const cities = [...byCity.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0], "es"));
  const regional = clients.filter((c) => c.city === "Huila");
  const [selected, setSelected] = useState<string | null>(null);
  const query = selected ? `${selected}, Huila, Colombia` : "Huila, Colombia";

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
      <div>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[3px] bg-dym-line sm:grid-cols-3">
          {[
            [String(cities.length), "Municipios del Huila"],
            [String(clients.length), "Instituciones clientes"],
            ["Huila", "y la región"],
          ].map(([v, l]) => (
            <div key={l} className="bg-white px-5 py-5 last:col-span-2 sm:last:col-span-1">
              <p className="font-[family-name:var(--font-display-dym)] text-4xl font-bold text-dym-petrol">{v}</p>
              <p className="text-sm text-dym-muted">{l}</p>
            </div>
          ))}
        </div>
        <ul className="mt-6 space-y-2" aria-label="Municipios con instituciones clientes">
          <li>
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-pressed={selected === null}
              className={cn("flex w-full items-center gap-3 rounded-[3px] border px-4 py-3 text-left transition-colors", selected === null ? "border-dym-petrol bg-dym-petrol text-white" : "border-dym-line bg-white text-dym-ink hover:border-dym-petrol/40")}
            >
              <MapPin aria-hidden className={cn("h-4 w-4", selected === null ? "text-dym-lime" : "text-dym-sky")} />
              <span className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide">Todo el Huila</span>
            </button>
          </li>
          {cities.map(([city, names]) => {
            const on = selected === city;
            return (
              <li key={city}>
                <button
                  type="button"
                  onClick={() => setSelected(city)}
                  aria-pressed={on}
                  className={cn("flex w-full items-start gap-3 rounded-[3px] border px-4 py-3 text-left transition-colors", on ? "border-dym-petrol bg-dym-petrol text-white" : "border-dym-line bg-white text-dym-ink hover:border-dym-petrol/40")}
                >
                  <MapPin aria-hidden className={cn("mt-1 h-4 w-4 shrink-0", on ? "text-dym-lime" : "text-dym-sky")} />
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide">{city}</span>
                      <span className={cn("rounded-[2px] px-2 py-0.5 text-xs font-bold", on ? "bg-dym-lime text-dym-petrol" : "bg-dym-mist text-dym-petrol")}>
                        {names.length} {names.length === 1 ? "institución" : "instituciones"}
                      </span>
                    </span>
                    <span className={cn("mt-1 block text-sm leading-snug", on ? "text-white/80" : "text-dym-muted")}>{names.join(" · ")}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        {regional.length > 0 && (
          <p className="mt-4 text-sm text-dym-muted">
            Cobertura departamental: {regional.map((r) => r.name).join(" · ")}.
          </p>
        )}
      </div>
      <div className="relative min-h-[22rem] overflow-hidden rounded-[3px] border border-dym-line bg-dym-mist lg:sticky lg:top-32 lg:h-[34rem] lg:self-start">
        <iframe key={query} title={`Mapa: ${query}`} src={mapsEmbedUrl(query)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
        <span className="pointer-events-none absolute left-4 top-4 rounded-[2px] bg-dym-petrol px-3 py-1.5 font-[family-name:var(--font-display-dym)] text-sm font-bold uppercase tracking-wide text-white shadow">
          {selected ?? "Departamento del Huila"}
        </span>
      </div>
    </div>
  );
}
