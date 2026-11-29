"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import type { LeadState } from "@/server/leads/actions";
import { cn } from "@/lib/utils";

export interface LeadTheme {
  input: string;
  label: string;
  button: string;
  link: string;
}

export function LeadField({
  name,
  label,
  error,
  hint,
  required,
  theme,
  className,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  theme: LeadTheme;
  className?: string;
  children: (a: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string; className: string }) => ReactNode;
}) {
  const id = `lead-${name}`;
  const desc = [hint && `${id}-h`, error && `${id}-e`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className={cn("mb-1.5 block text-sm font-semibold", theme.label)}>
        {label} {required ? <span aria-hidden className="text-[#b93543]">*</span> : <span className="font-normal opacity-60">(opcional)</span>}
      </label>
      {children({ id, name, "aria-invalid": Boolean(error), "aria-describedby": desc, className: theme.input })}
      {hint && !error && (
        <p id={`${id}-h`} className="mt-1.5 text-xs opacity-70">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-e`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-[#b93543]">
          <AlertTriangle aria-hidden className="h-4 w-4 shrink-0" /> {error}
        </p>
      )}
    </div>
  );
}

/** Resultado honesto: guardado real, o mensaje listo para enviar si no hay backend. */
export function LeadResult({ state, sentTitle, sentText }: { state: LeadState; sentTitle: string; sentText: string }) {
  // Lleva la confirmación a la vista y le da el foco (lectores de pantalla y cabeceras fijas).
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [state.status]);
  if (state.status === "sent")
    return (
      <div ref={ref} role="status" tabIndex={-1} className="scroll-mt-28 rounded-lg border border-[#bfe2d7] outline-none bg-[#f0f9f6] p-8 text-center text-[#1C2B35]">
        <CheckCircle2 aria-hidden className="mx-auto h-11 w-11 text-[#187d65]" />
        <h3 className="mt-4 text-xl font-bold">{sentTitle}</h3>
        <p className="mt-2 opacity-80">{sentText}</p>
        <p className="mt-4 text-sm">
          Número de radicado: <strong className="font-mono">{state.reference}</strong>
        </p>
      </div>
    );
  if (state.status === "fallback")
    return (
      <div ref={ref} role="status" tabIndex={-1} className="scroll-mt-28 rounded-lg border border-black/10 outline-none bg-[#f4f6f8] p-8 text-[#1C2B35]">
        <h3 className="text-xl font-bold">Su solicitud está lista para enviar</h3>
        <p className="mt-2 opacity-80">
          El envío automático desde el sitio aún no está habilitado. Su mensaje ya está redactado: elija cómo enviarlo y llegará directamente a la empresa.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={state.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-md bg-[#1f7a4d] px-5 font-semibold text-white hover:bg-[#186640]">
            <MessageCircle aria-hidden className="h-4 w-4" /> Enviar por WhatsApp
          </a>
          <a href={state.mailto} className="inline-flex h-11 items-center gap-2 rounded-md border border-black/15 bg-white px-5 font-semibold hover:bg-black/[0.03]">
            <Mail aria-hidden className="h-4 w-4" /> Enviar por correo
          </a>
        </div>
      </div>
    );
  return null;
}

export function LeadAlert({ state }: { state: LeadState }) {
  if (state.status === "blocked")
    return (
      <p role="alert" className="flex gap-2 rounded-md border border-[#ecd6b4] bg-[#fdf8f0] p-3 text-sm text-[#1C2B35]">
        <AlertTriangle aria-hidden className="h-4 w-4 shrink-0 text-[#ab6a14]" /> {state.message}
      </p>
    );
  if (state.status === "invalid")
    return (
      <p role="alert" className="text-sm font-semibold text-[#b93543]">
        Revise los campos señalados.
      </p>
    );
  return null;
}
