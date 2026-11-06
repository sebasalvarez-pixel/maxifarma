import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const inputCls =
  "block w-full rounded-lg border border-line bg-white px-4 py-2.5 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors focus:border-navy focus:outline-none focus:ring-4 focus:ring-navy/10 aria-[invalid=true]:border-danger disabled:bg-ice disabled:text-muted";

export function FormField({
  name,
  label,
  error,
  hint,
  children,
  className,
  optional,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  children: (a: { id: string; name: string; "aria-invalid": boolean; "aria-describedby"?: string }) => ReactNode;
  className?: string;
  optional?: boolean;
}) {
  const id = `fld-${name}`;
  const desc = [hint && `${id}-h`, error && `${id}-e`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-muted">(opcional)</span>}
      </label>
      {children({ id, name, "aria-invalid": Boolean(error), "aria-describedby": desc })}
      {hint && !error && (
        <p id={`${id}-h`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-e`} className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-danger">
          <AlertTriangle aria-hidden className="h-4 w-4" /> {error}
        </p>
      )}
    </div>
  );
}

export function FormMessage({ state }: { state: { status: string; message?: string } }) {
  if (state.status === "error")
    return (
      <p role="alert" className="flex items-start gap-2 rounded-lg border border-[#efc9cd] bg-[#fdf3f4] p-3 text-sm text-danger">
        <AlertTriangle aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /> {state.message}
      </p>
    );
  if (state.status === "ok")
    return (
      <p role="status" className="flex items-start gap-2 rounded-lg border border-[#bfe2d7] bg-[#f0f9f6] p-3 text-sm text-success">
        <CheckCircle2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0" /> {state.message}
      </p>
    );
  return null;
}

export function SubmitLabel({ pending, idle, busy }: { pending: boolean; idle: ReactNode; busy: string }) {
  return <span className={cn("inline-flex items-center gap-2")}>{pending ? busy : idle}</span>;
}
