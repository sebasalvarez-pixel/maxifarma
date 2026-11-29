"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";
import { submitEthics, submitPqrs, type LeadState } from "@/server/leads/actions";
import { ETHICS_CATEGORIES, PQRS_TYPES } from "@/server/leads/schema";
import { keepValuesOnSubmit } from "@/components/ui/use-keep-values";
import { AntiSpamFields, useStartedAt } from "./use-started-at";
import { LeadAlert, LeadField, LeadResult, type LeadTheme } from "./lead-ui";

const theme: LeadTheme = {
  input:
    "block w-full rounded-md border border-mx-stone bg-white px-4 py-3 text-[0.9375rem] text-mx-text placeholder:text-mx-muted/70 transition-colors focus:border-mx-ink focus:outline-none focus:ring-4 focus:ring-mx-ink/10 aria-[invalid=true]:border-[#b93543]",
  label: "text-mx-text",
  button: "",
  link: "text-mx-bronze-ink",
};
const brands = [
  { value: "maxar", label: "MAXAR Holding Group" },
  { value: "maxifarma", label: "MAXIFARMA INC SAS" },
  { value: "dym", label: "D&M Dotaciones Médicas y Suministros" },
];

function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <button type="submit" disabled={pending} className="inline-flex h-12 items-center gap-2 rounded-md bg-mx-ink px-7 font-semibold text-white transition-colors hover:bg-mx-ink-2 disabled:opacity-60">
      {pending && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />} {children}
    </button>
  );
}

function Consent({ error, label }: { error?: string; label?: string }) {
  return (
    <div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-mx-text">
        <input type="checkbox" name="consent" aria-invalid={Boolean(error)} className="mt-0.5 h-5 w-5 shrink-0 accent-mx-ink" />
        <span>
          {label ?? "Autorizo el tratamiento de mis datos personales para atender esta solicitud, conforme a la"}{" "}
          <Link href="/tratamiento-de-datos" className="font-semibold text-mx-bronze-ink underline underline-offset-2">política de tratamiento de datos</Link> (Ley 1581 de 2012).
        </span>
      </label>
      {error && <p className="mt-1.5 text-sm font-medium text-[#b93543]">{error}</p>}
    </div>
  );
}

export function PqrsForm({ brand }: { brand?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitPqrs, { status: "idle" });
  const started = useStartedAt(state);
  if (state.status === "sent" || state.status === "fallback")
    return <LeadResult state={state} sentTitle="PQRS radicada" sentText="Guarde su número de radicado. Le responderemos al correo indicado dentro de los plazos de la normativa aplicable." />;
  const e = state.status === "invalid" ? state.errors : {};
  return (
    <form onSubmit={keepValuesOnSubmit(action)} noValidate className="space-y-5">
      <AntiSpamFields startedRef={started} />
      <LeadAlert state={state} />
      <div className="grid gap-5 sm:grid-cols-2">
        <LeadField name="kind" label="Tipo de solicitud" required error={e.kind} theme={theme}>
          {(a) => (
            <select {...a} defaultValue="peticion">
              {Object.entries(PQRS_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          )}
        </LeadField>
        <LeadField name="brand" label="Empresa" required error={e.brand} theme={theme}>
          {(a) => (
            <select {...a} defaultValue={brand && brands.some((b) => b.value === brand) ? brand : "maxar"}>
              {brands.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
            </select>
          )}
        </LeadField>
        <LeadField name="name" label="Nombre completo" required error={e.name} theme={theme}>
          {(a) => <input {...a} autoComplete="name" />}
        </LeadField>
        <LeadField name="email" label="Correo electrónico" required error={e.email} theme={theme}>
          {(a) => <input {...a} type="email" autoComplete="email" />}
        </LeadField>
        <LeadField name="phone" label="Teléfono" error={e.phone} theme={theme} className="sm:col-span-2">
          {(a) => <input {...a} type="tel" autoComplete="tel" />}
        </LeadField>
      </div>
      <LeadField name="message" label="Descripción" required error={e.message} theme={theme} hint="No incluya datos clínicos ni de terceros.">
        {(a) => <textarea {...a} rows={5} className={`${a.className} resize-y`} />}
      </LeadField>
      <Consent error={e.consent} />
      <Submit pending={pending}>Radicar PQRS</Submit>
    </form>
  );
}

export function EthicsForm({ brand }: { brand?: string }) {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitEthics, { status: "idle" });
  const [anonymous, setAnonymous] = useState(true);
  const started = useStartedAt(state);
  if (state.status === "sent")
    return <LeadResult state={state} sentTitle="Reporte recibido" sentText="Su reporte será revisado de forma confidencial por el personal autorizado. Conserve el número de radicado." />;
  const e = state.status === "invalid" ? state.errors : {};
  return (
    <form onSubmit={keepValuesOnSubmit(action)} noValidate className="space-y-5">
      <AntiSpamFields startedRef={started} />
      <LeadAlert state={state} />
      <div className="grid gap-5 sm:grid-cols-2">
        <LeadField name="brand" label="Empresa" required error={e.brand} theme={theme}>
          {(a) => (
            <select {...a} defaultValue={brand && brands.some((b) => b.value === brand) ? brand : "maxar"}>
              {brands.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
            </select>
          )}
        </LeadField>
        <LeadField name="category" label="Categoría" required error={e.category} theme={theme}>
          {(a) => (
            <select {...a} defaultValue="">
              <option value="" disabled>Seleccione…</option>
              {Object.entries(ETHICS_CATEGORIES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </select>
          )}
        </LeadField>
      </div>
      <LeadField name="message" label="Descripción de los hechos" required error={e.message} theme={theme} hint="Indique qué ocurrió, cuándo y dónde. Evite datos clínicos.">
        {(a) => <textarea {...a} rows={6} className={`${a.className} resize-y`} />}
      </LeadField>
      <label className="flex items-center gap-3 rounded-md border border-mx-stone bg-white px-4 py-3 text-sm font-semibold text-mx-text">
        <input type="checkbox" name="anonymous" checked={anonymous} onChange={(ev) => setAnonymous(ev.target.checked)} className="h-5 w-5 accent-mx-ink" />
        Reportar de forma anónima
      </label>
      {!anonymous && (
        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <LeadField name="name" label="Nombre" required error={e.name} theme={theme}>
              {(a) => <input {...a} autoComplete="name" />}
            </LeadField>
            <LeadField name="email" label="Correo" required error={e.email} theme={theme}>
              {(a) => <input {...a} type="email" autoComplete="email" />}
            </LeadField>
          </div>
          <Consent error={e.consent} label="Autorizo el tratamiento de mis datos para gestionar este reporte, conforme a la" />
        </div>
      )}
      <p className="flex gap-2 text-sm text-mx-muted">
        <ShieldCheck aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-mx-ink" />
        El reporte solo lo puede consultar el personal autorizado para la línea ética.
      </p>
      <Submit pending={pending}>Enviar reporte</Submit>
    </form>
  );
}
