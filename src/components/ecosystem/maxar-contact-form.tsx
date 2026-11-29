"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import { submitMaxarContact, type LeadState } from "@/server/leads/actions";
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

export function MaxarContactForm() {
  const [state, action, pending] = useActionState<LeadState, FormData>(submitMaxarContact, { status: "idle" });
  const started = useStartedAt(state);
  if (state.status === "sent" || state.status === "fallback")
    return <LeadResult state={state} sentTitle="Mensaje recibido" sentText="Gracias por escribirnos. Le responderemos por correo electrónico." />;
  const e = state.status === "invalid" ? state.errors : {};
  return (
    <form onSubmit={keepValuesOnSubmit(action)} noValidate className="space-y-5">
      <AntiSpamFields startedRef={started} />
      <LeadAlert state={state} />
      <div className="grid gap-5 sm:grid-cols-2">
        <LeadField name="name" label="Nombre completo" required error={e.name} theme={theme}>
          {(a) => <input {...a} autoComplete="name" />}
        </LeadField>
        <LeadField name="email" label="Correo electrónico" required error={e.email} theme={theme}>
          {(a) => <input {...a} type="email" autoComplete="email" />}
        </LeadField>
        <LeadField name="phone" label="Teléfono" error={e.phone} theme={theme}>
          {(a) => <input {...a} type="tel" autoComplete="tel" />}
        </LeadField>
        <LeadField name="organization" label="Empresa o institución" error={e.organization} theme={theme}>
          {(a) => <input {...a} autoComplete="organization" />}
        </LeadField>
      </div>
      <LeadField name="interest" label="¿Con quién desea hablar?" required error={e.interest} theme={theme}>
        {(a) => (
          <select {...a} defaultValue="maxar">
            <option value="maxar">MAXAR Holding Group</option>
            <option value="maxifarma">MAXIFARMA · medicamentos y tecnologías de la salud</option>
            <option value="dym">D&amp;M · dotaciones, dispositivos e insumos médicos</option>
          </select>
        )}
      </LeadField>
      <LeadField name="message" label="Mensaje" required error={e.message} theme={theme} hint="No incluya datos de salud de pacientes.">
        {(a) => <textarea {...a} rows={5} className={`${a.className} resize-y`} />}
      </LeadField>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-mx-text">
        <input type="checkbox" name="consent" aria-invalid={Boolean(e.consent)} className="mt-0.5 h-5 w-5 shrink-0 accent-mx-ink" />
        <span>
          Autorizo el tratamiento de mis datos personales para atender esta solicitud, conforme a la{" "}
          <Link href="/tratamiento-de-datos" className="font-semibold text-mx-bronze-ink underline underline-offset-2">
            política de tratamiento de datos
          </Link>{" "}
          (Ley 1581 de 2012).
        </span>
      </label>
      {e.consent && <p className="text-sm font-medium text-[#b93543]">{e.consent}</p>}
      <button
        type="submit"
        disabled={pending}
        className="group inline-flex h-12 items-center gap-2 rounded-md bg-mx-ink px-7 font-semibold text-mx-ivory transition-colors hover:bg-mx-ink-2 disabled:opacity-60"
      >
        {pending && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />} Enviar mensaje
        <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
      </button>
    </form>
  );
}
