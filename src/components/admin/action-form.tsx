"use client";

import { useActionState, type ReactNode } from "react";
import { Loader2 } from "lucide-react";
import type { FormState } from "@/server/auth/actions";
import { Button } from "@/components/ui/button";
import { FormMessage } from "@/components/ui/form";
import { keepValuesOnSubmit } from "@/components/ui/use-keep-values";

type Action = (s: FormState, fd: FormData) => Promise<FormState>;

/**
 * Formulario de acción del panel: muestra pendiente/éxito/error. `children`
 * recibe los errores por campo para mostrarlos junto a cada input.
 */
export function ActionForm({
  action,
  children,
  submitLabel = "Guardar",
  className,
  confirm,
  compact,
}: {
  action: Action;
  /** Nodo (desde Server Components) o función con errores por campo (desde Client Components). */
  children: ReactNode | ((errors: Record<string, string>) => ReactNode);
  submitLabel?: string;
  className?: string;
  confirm?: string;
  compact?: boolean;
}) {
  const [state, formAction, pending] = useActionState<FormState, FormData>(action, { status: "idle" });
  const errors = state.status === "error" ? (state.fields ?? {}) : {};
  return (
    <form noValidate className={className} onSubmit={keepValuesOnSubmit(formAction, confirm)}>
      {typeof children === "function" ? children(errors) : children}
      <div className={compact ? "mt-3 flex flex-wrap items-center gap-3" : "mt-6 space-y-3"}>
        <Button type="submit" size={compact ? "sm" : "md"} disabled={pending}>
          {pending && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />} {submitLabel}
        </Button>
        <FormMessage state={state} />
      </div>
    </form>
  );
}
