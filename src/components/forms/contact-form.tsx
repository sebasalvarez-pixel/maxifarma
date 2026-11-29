"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { submitContact, type ContactState } from "@/server/contact/actions";
import { REQUEST_TYPES, type RequestType } from "@/server/contact/schema";
import { Button, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const inputCls =
  "block w-full rounded-xl border border-line bg-white px-4 py-3 text-[0.9375rem] text-ink placeholder:text-muted/70 shadow-[inset_0_1px_2px_rgb(23_32_64/0.04)] transition-colors focus:border-navy focus:outline-none focus:ring-4 focus:ring-navy/10 aria-[invalid=true]:border-danger aria-[invalid=true]:ring-danger/10";

function Field({
  name,
  label,
  error,
  required,
  hint,
  className,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: (a11y: { id: string; "aria-invalid": boolean; "aria-describedby"?: string; required?: boolean }) => ReactNode;
}) {
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {required ? <span className="text-danger" aria-hidden>*</span> : <span className="font-normal text-muted">(opcional)</span>}
      </label>
      {children({ id, "aria-invalid": Boolean(error), "aria-describedby": describedBy, required })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger">
          <AlertTriangle aria-hidden className="h-4 w-4" /> {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({
  defaultType = "contacto",
  lockType = false,
  institutional = false,
  defaultMessage = "",
}: {
  defaultType?: RequestType;
  lockType?: boolean;
  institutional?: boolean;
  defaultMessage?: string;
}) {
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, { status: "idle" });
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const formId = useId();

  const t0 = useRef(0);
  const formKey = state.status === "invalid" ? JSON.stringify(state.values) : "init";

  // Marca de inicio (antispam). Se fija en cliente y se reaplica si el formulario se remonta.
  useEffect(() => {
    if (!t0.current) t0.current = Date.now();
    if (startedRef.current) startedRef.current.value = String(t0.current);
  }, [formKey]);

  useEffect(() => {
    if (state.status === "invalid") {
      const first = document.querySelector<HTMLElement>(`[data-form="${formId}"] [aria-invalid="true"]`);
      first?.focus();
    } else if (state.status !== "idle") {
      statusRef.current?.focus();
    }
  }, [state, formId]);

  if (state.status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-xl border border-[#bfe2d7] bg-[#f0f9f6] p-8 text-center">
        <CheckCircle2 aria-hidden className="mx-auto h-12 w-12 text-success" />
        <h3 className="mt-4 text-xl font-bold text-navy">Solicitud enviada</h3>
        <p className="mt-2 text-muted">Recibimos su mensaje. Un asesor de MAXIFARMA le responderá por correo electrónico.</p>
      </div>
    );
  }

  if (state.status === "fallback") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-xl border border-line bg-ice p-8">
        <h3 className="text-xl font-bold text-navy">Su solicitud está lista para enviar</h3>
        <p className="mt-2 text-muted">
          {state.reason === "not_configured"
            ? "El envío automático desde el sitio aún no está habilitado."
            : "No fue posible enviar su solicitud en este momento."}{" "}
          Su mensaje ya está redactado: elija cómo enviarlo y llegará directamente a MAXIFARMA.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={state.whatsapp} external className="bg-[#1f7a4d] hover:bg-[#186640]">
            <MessageCircle aria-hidden className="h-4 w-4" /> Enviar por WhatsApp
          </ButtonLink>
          <ButtonLink href={state.mailto} variant="secondary">
            <Mail aria-hidden className="h-4 w-4" /> Enviar por correo
          </ButtonLink>
        </div>
      </div>
    );
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = state.status === "invalid" ? state.values : {};
  const v = (k: string, d = "") => values[k] ?? d;
  return (
    // `key` reinicia los campos no controlados con los valores devueltos por el servidor.
    <form key={formKey} action={action} noValidate data-form={formId} className="space-y-5" aria-describedby={`${formId}-req`}>
      <p id={`${formId}-req`} className="text-sm text-muted">
        Los campos marcados con <span className="text-danger">*</span> son obligatorios.
      </p>

      {state.status === "blocked" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="flex gap-3 rounded-xl border border-[#ecd6b4] bg-[#fdf8f0] p-4 text-sm text-ink">
          <AlertTriangle aria-hidden className="h-5 w-5 shrink-0 text-warning" /> {state.message}
        </div>
      )}
      {state.status === "invalid" && (
        <p role="alert" className="text-sm font-semibold text-danger">
          Revise los campos señalados.
        </p>
      )}

      {/* Antispam */}
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          No llenar este campo
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>

      {lockType ? (
        <input type="hidden" name="type" value={defaultType} />
      ) : (
        <Field name="type" label="Tipo de solicitud" required error={errors.type}>
          {(a) => (
            <select {...a} name="type" defaultValue={v("type", defaultType)} className={inputCls}>
              {Object.entries(REQUEST_TYPES).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          )}
        </Field>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Nombre completo" required error={errors.name}>
          {(a) => <input {...a} name="name" autoComplete="name" defaultValue={v("name")} className={inputCls} />}
        </Field>
        <Field name="email" label="Correo electrónico" required error={errors.email}>
          {(a) => <input {...a} name="email" type="email" autoComplete="email" inputMode="email" defaultValue={v("email")} className={inputCls} />}
        </Field>
        <Field name="phone" label="Teléfono" error={errors.phone}>
          {(a) => <input {...a} name="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue={v("phone")} className={inputCls} />}
        </Field>
        <Field name="city" label="Ciudad" error={errors.city}>
          {(a) => <input {...a} name="city" autoComplete="address-level2" defaultValue={v("city")} className={inputCls} />}
        </Field>
        <Field name="organization" label="Institución u organización" required={institutional} error={errors.organization}>
          {(a) => <input {...a} name="organization" autoComplete="organization" defaultValue={v("organization")} className={inputCls} />}
        </Field>
        <Field name="nit" label="NIT" error={errors.nit} hint="Solo instituciones. Ej.: 900123456-7">
          {(a) => <input {...a} name="nit" inputMode="numeric" defaultValue={v("nit")} className={inputCls} />}
        </Field>
      </div>

      <Field
        name="message"
        label={institutional ? "Detalle de la solicitud" : "Mensaje"}
        required
        error={errors.message}
        hint="No incluya datos de salud, diagnósticos ni fórmulas médicas en este formulario."
      >
        {(a) => <textarea {...a} name="message" rows={5} defaultValue={v("message", defaultMessage)} className={cn(inputCls, "resize-y")} />}
      </Field>

      <div>
        <label className="flex items-start gap-3 text-sm leading-relaxed text-ink">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "f-consent-err" : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-line accent-navy"
          />
          <span>
            Autorizo a {"MAXIFARMA INC SAS"} el tratamiento de mis datos personales para atender esta solicitud, conforme a la{" "}
            <Link href="/maxifarma/legal/tratamiento-de-datos" className="font-semibold text-navy underline underline-offset-2">
              política de tratamiento de datos
            </Link>{" "}
            (Ley 1581 de 2012). <span className="text-danger" aria-hidden>*</span>
          </span>
        </label>
        {errors.consent && (
          <p id="f-consent-err" className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger">
            <AlertTriangle aria-hidden className="h-4 w-4" /> {errors.consent}
          </p>
        )}
      </div>

      <Button type="submit" size="lg" disabled={pending} className="w-full sm:w-auto">
        {pending ? (
          <>
            <Loader2 aria-hidden className="h-4 w-4 animate-spin" /> Enviando…
          </>
        ) : (
          <>
            <Send aria-hidden className="h-4 w-4" /> {institutional ? "Enviar solicitud" : "Enviar mensaje"}
          </>
        )}
      </Button>
      <p aria-live="polite" className="sr-only">
        {pending ? "Enviando solicitud" : ""}
      </p>
    </form>
  );
}
