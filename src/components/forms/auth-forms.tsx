"use client";

import Link from "next/link";
import { useActionState } from "react";
import { Loader2 } from "lucide-react";
import {
  requestPasswordReset,
  signIn,
  signUp,
  updatePassword,
  verifyMfa,
  type FormState,
} from "@/server/auth/actions";
import { Button } from "@/components/ui/button";
import { FormField, FormMessage, inputCls } from "@/components/ui/form";
import { keepValuesOnSubmit } from "@/components/ui/use-keep-values";

const idle: FormState = { status: "idle" };
const err = (s: FormState, k: string) => (s.status === "error" ? s.fields?.[k] : undefined);

function Submit({ pending, children }: { pending: boolean; children: React.ReactNode }) {
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full">
      {pending && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />} {children}
    </Button>
  );
}

export function SignInForm({ next }: { next?: string }) {
  const [s, action, pending] = useActionState(signIn, idle);
  return (
    <form onSubmit={keepValuesOnSubmit(action)} className="space-y-5" noValidate>
      <FormMessage state={s} />
      <input type="hidden" name="next" value={next ?? ""} />
      <FormField name="email" label="Correo electrónico" error={err(s, "email")}>
        {(a) => <input {...a} type="email" autoComplete="email" required className={inputCls} />}
      </FormField>
      <FormField name="password" label="Contraseña" error={err(s, "password")}>
        {(a) => <input {...a} type="password" autoComplete="current-password" required className={inputCls} />}
      </FormField>
      <div className="flex justify-end">
        <Link href="/maxifarma/recuperar" className="text-sm font-semibold text-navy hover:underline">
          ¿Olvidó su contraseña?
        </Link>
      </div>
      <Submit pending={pending}>Ingresar</Submit>
    </form>
  );
}

export function SignUpForm() {
  const [s, action, pending] = useActionState(signUp, idle);
  if (s.status === "ok") return <FormMessage state={s} />;
  return (
    <form onSubmit={keepValuesOnSubmit(action)} className="space-y-5" noValidate>
      <FormMessage state={s} />
      <FormField name="fullName" label="Nombre completo" error={err(s, "fullName")}>
        {(a) => <input {...a} autoComplete="name" className={inputCls} />}
      </FormField>
      <FormField name="email" label="Correo electrónico" error={err(s, "email")}>
        {(a) => <input {...a} type="email" autoComplete="email" className={inputCls} />}
      </FormField>
      <FormField name="password" label="Contraseña" error={err(s, "password")} hint="Mínimo 10 caracteres.">
        {(a) => <input {...a} type="password" autoComplete="new-password" className={inputCls} />}
      </FormField>
      <label className="flex items-start gap-3 text-sm text-ink">
        <input type="checkbox" name="consent" className="mt-0.5 h-5 w-5 shrink-0 accent-navy" aria-invalid={Boolean(err(s, "consent"))} />
        <span>
          Autorizo el tratamiento de mis datos personales conforme a la{" "}
          <Link href="/maxifarma/legal/tratamiento-de-datos" className="font-semibold text-navy underline">
            política de tratamiento de datos
          </Link>
          .
        </span>
      </label>
      {err(s, "consent") && <p className="text-sm font-medium text-danger">{err(s, "consent")}</p>}
      <label className="flex items-start gap-3 text-sm text-ink">
        <input type="checkbox" name="marketing" className="mt-0.5 h-5 w-5 shrink-0 accent-navy" />
        <span>Acepto recibir comunicaciones comerciales (opcional, puede retirarlo cuando quiera).</span>
      </label>
      <Submit pending={pending}>Crear cuenta</Submit>
    </form>
  );
}

export function ResetRequestForm() {
  const [s, action, pending] = useActionState(requestPasswordReset, idle);
  return (
    <form onSubmit={keepValuesOnSubmit(action)} className="space-y-5" noValidate>
      <FormMessage state={s} />
      {s.status !== "ok" && (
        <>
          <FormField name="email" label="Correo electrónico" error={err(s, "email")}>
            {(a) => <input {...a} type="email" autoComplete="email" className={inputCls} />}
          </FormField>
          <Submit pending={pending}>Enviar enlace</Submit>
        </>
      )}
    </form>
  );
}

export function UpdatePasswordForm() {
  const [s, action, pending] = useActionState(updatePassword, idle);
  return (
    <form onSubmit={keepValuesOnSubmit(action)} className="space-y-5" noValidate>
      <FormMessage state={s} />
      {s.status !== "ok" && (
        <>
          <FormField name="password" label="Nueva contraseña" error={err(s, "password")} hint="Mínimo 10 caracteres.">
            {(a) => <input {...a} type="password" autoComplete="new-password" className={inputCls} />}
          </FormField>
          <FormField name="confirm" label="Confirmar contraseña" error={err(s, "confirm")}>
            {(a) => <input {...a} type="password" autoComplete="new-password" className={inputCls} />}
          </FormField>
          <Submit pending={pending}>Guardar contraseña</Submit>
        </>
      )}
    </form>
  );
}

export function MfaVerifyForm({ next, factorId }: { next?: string; factorId?: string }) {
  const [s, action, pending] = useActionState(verifyMfa, idle);
  return (
    <form onSubmit={keepValuesOnSubmit(action)} className="space-y-5" noValidate>
      <FormMessage state={s} />
      <input type="hidden" name="next" value={next ?? ""} />
      {factorId && <input type="hidden" name="factorId" value={factorId} />}
      <FormField name="code" label="Código de 6 dígitos" hint="Ábralo en su aplicación de autenticación (Google Authenticator, Microsoft Authenticator…).">
        {(a) => <input {...a} inputMode="numeric" autoComplete="one-time-code" maxLength={7} className={`${inputCls} text-center text-2xl tracking-[0.4em]`} />}
      </FormField>
      <Submit pending={pending}>Verificar</Submit>
    </form>
  );
}
