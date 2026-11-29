"use client";

import Link from "next/link";
import { useActionState, useRef, useState } from "react";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { submitDymQuote, type LeadState } from "@/server/leads/actions";
import { DYM_LINES, todayBogota, type DymLine } from "@/server/leads/schema";
import { keepValuesOnSubmit } from "@/components/ui/use-keep-values";
import { AntiSpamFields, useStartedAt } from "./use-started-at";
import { LeadAlert, LeadField, LeadResult, type LeadTheme } from "./lead-ui";

const theme: LeadTheme = {
  input:
    "block w-full rounded-[3px] border border-dym-line bg-white px-3.5 py-2.5 text-[0.9375rem] text-dym-ink placeholder:text-dym-muted/70 transition-colors focus:border-dym-sky focus:outline-none focus:ring-4 focus:ring-dym-sky/15 aria-[invalid=true]:border-[#b93543]",
  label: "text-dym-ink",
  button: "",
  link: "text-dym-sky",
};


export function DymQuoteForm({ preselect }: { preselect?: DymLine }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitDymQuote, { status: "idle" });
  // Ids deterministas (iguales en servidor y cliente) para evitar desajustes de hidratación.
  const [rows, setRows] = useState([{ id: 1 }, { id: 2 }]);
  const nextId = useRef(3);
  const newRow = () => ({ id: nextId.current++ });
  const started = useStartedAt(state);
  const today = todayBogota();

  if (state.status === "sent" || state.status === "fallback")
    return (
      <LeadResult
        state={state}
        sentTitle="Solicitud de cotización recibida"
        sentText="Nuestro equipo revisará las referencias y le confirmará disponibilidad y tiempos de entrega."
      />
    );
  const e = state.status === "invalid" ? state.errors : {};

  return (
    <form onSubmit={keepValuesOnSubmit(action)} noValidate className="space-y-8">
      <AntiSpamFields startedRef={started} />
      <LeadAlert state={state} />

      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">1 · Institución y contacto</legend>
        <LeadField name="organization" label="Institución o empresa" required error={e.organization} theme={theme}>
          {(a) => <input {...a} autoComplete="organization" />}
        </LeadField>
        <LeadField name="nit" label="NIT" error={e.nit} theme={theme} hint="Ej.: 900123456-7">
          {(a) => <input {...a} inputMode="numeric" />}
        </LeadField>
        <LeadField name="name" label="Nombre de contacto" required error={e.name} theme={theme}>
          {(a) => <input {...a} autoComplete="name" />}
        </LeadField>
        <LeadField name="role" label="Cargo" error={e.role} theme={theme}>
          {(a) => <input {...a} autoComplete="organization-title" placeholder="Ej.: Jefe de compras" />}
        </LeadField>
        <LeadField name="email" label="Correo electrónico" required error={e.email} theme={theme}>
          {(a) => <input {...a} type="email" autoComplete="email" />}
        </LeadField>
        <LeadField name="phone" label="Teléfono / celular" required error={e.phone} theme={theme}>
          {(a) => <input {...a} type="tel" autoComplete="tel" />}
        </LeadField>
        <LeadField name="city" label="Ciudad de entrega" required error={e.city} theme={theme}>
          {(a) => <input {...a} autoComplete="address-level2" />}
        </LeadField>
        <LeadField name="requiredDate" label="Fecha requerida" required error={e.requiredDate} theme={theme}>
          {(a) => <input {...a} type="date" min={today} />}
        </LeadField>
      </fieldset>

      <fieldset aria-describedby={e.lines ? "lines-e" : undefined}>
        <legend className="mb-4 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">2 · Líneas de interés</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(Object.entries(DYM_LINES) as [DymLine, string][]).map(([k, label]) => (
            <label key={k} className="flex cursor-pointer items-start gap-3 rounded-[3px] border border-dym-line bg-white px-4 py-3 text-sm text-dym-ink transition-colors has-[:checked]:border-dym-sky has-[:checked]:bg-dym-sky/[0.06]">
              <input type="checkbox" name="lines" value={k} defaultChecked={preselect === k} className="mt-0.5 h-4 w-4 accent-[#1E9CD7]" />
              {label}
            </label>
          ))}
        </div>
        {e.lines && (
          <p id="lines-e" className="mt-2 text-sm font-medium text-[#b93543]">
            {e.lines}
          </p>
        )}
      </fieldset>

      <fieldset>
        <legend className="mb-1 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol">3 · Referencias y cantidades</legend>
        <p className="mb-4 text-sm text-dym-muted">Indique la referencia (nombre, presentación o código) y la cantidad requerida.</p>
        {e.items && <p className="mb-3 text-sm font-medium text-[#b93543]">{e.items}</p>}
        <ol className="space-y-3">
          {rows.map((r, i) => {
            const er = (f: string) => e[`items.${i}.${f}`];
            return (
              <li key={r.id} className="grid grid-cols-[1fr_6.5rem_auto] items-start gap-2 sm:grid-cols-[1fr_7rem_8rem_auto]">
                <div className="min-w-0">
                  <label htmlFor={`ref-${r.id}`} className="sr-only">Referencia {i + 1}</label>
                  <input id={`ref-${r.id}`} name="item_reference" placeholder={`Referencia ${i + 1}`} aria-invalid={Boolean(er("reference"))} className={theme.input} />
                  {er("reference") && <p className="mt-1 text-xs text-[#b93543]">{er("reference")}</p>}
                </div>
                <div>
                  <label htmlFor={`qty-${r.id}`} className="sr-only">Cantidad {i + 1}</label>
                  <input id={`qty-${r.id}`} name="item_quantity" type="number" min={1} inputMode="numeric" placeholder="Cant." aria-invalid={Boolean(er("quantity"))} className={theme.input} />
                  {er("quantity") && <p className="mt-1 text-xs text-[#b93543]">{er("quantity")}</p>}
                </div>
                <div className="hidden sm:block">
                  <label htmlFor={`unit-${r.id}`} className="sr-only">Unidad {i + 1}</label>
                  <input id={`unit-${r.id}`} name="item_unit" placeholder="Unidad (caja…)" className={theme.input} />
                </div>
                <button
                  type="button"
                  onClick={() => setRows((rs) => (rs.length > 1 ? rs.filter((x) => x.id !== r.id) : rs))}
                  disabled={rows.length === 1}
                  aria-label={`Quitar referencia ${i + 1}`}
                  className="mt-1 rounded p-2 text-dym-muted transition-colors hover:bg-dym-mist hover:text-[#b93543] disabled:opacity-30"
                >
                  <Trash2 aria-hidden className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ol>
        <button
          type="button"
          onClick={() => setRows((rs) => (rs.length < 30 ? [...rs, newRow()] : rs))}
          disabled={rows.length >= 30}
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-dym-petrol hover:text-dym-sky disabled:opacity-40"
        >
          <Plus aria-hidden className="h-4 w-4" /> Agregar referencia
        </button>
      </fieldset>

      <LeadField name="notes" label="Observaciones" error={e.notes} theme={theme} hint="Condiciones de entrega, marcas preferidas, etc. No incluya datos de pacientes.">
        {(a) => <textarea {...a} rows={3} className={`${a.className} resize-y`} />}
      </LeadField>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-dym-ink">
          <input type="checkbox" name="consent" aria-invalid={Boolean(e.consent)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#0C3B54]" />
          <span>
            Autorizo a D&amp;M Dotaciones Médicas y Suministros S.A.S. el tratamiento de mis datos para atender esta solicitud, conforme a la{" "}
            <Link href="/dym/tratamiento-de-datos" className="font-semibold text-dym-petrol underline underline-offset-2">
              política de tratamiento de datos
            </Link>{" "}
            (Ley 1581 de 2012).
          </span>
        </label>
        {e.consent && <p className="mt-1.5 text-sm font-medium text-[#b93543]">{e.consent}</p>}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-12 items-center gap-2 rounded-[3px] bg-dym-lime px-8 font-[family-name:var(--font-display-dym)] text-lg font-bold uppercase tracking-wide text-dym-petrol transition-colors hover:bg-[#9fcb52] disabled:opacity-60"
      >
        {pending && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />} Enviar solicitud de cotización
      </button>
    </form>
  );
}
