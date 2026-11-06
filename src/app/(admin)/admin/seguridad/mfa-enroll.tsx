"use client";

import { useState, useTransition } from "react";
import { Loader2 } from "lucide-react";
import { startMfaEnrollment } from "@/server/auth/actions";
import { MfaVerifyForm } from "@/components/forms/auth-forms";
import { Button } from "@/components/ui/button";

export function MfaEnroll() {
  const [data, setData] = useState<{ factorId: string; qr: string; secret: string } | null>(null);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  if (!data)
    return (
      <div>
        <p className="text-sm text-muted">Necesitará una aplicación como Google Authenticator o Microsoft Authenticator.</p>
        {error && <p role="alert" className="mt-3 text-sm text-danger">{error}</p>}
        <Button
          className="mt-4"
          disabled={pending}
          onClick={() =>
            start(async () => {
              const r = await startMfaEnrollment();
              if (r.ok) setData(r);
              else setError(r.message);
            })
          }
        >
          {pending && <Loader2 aria-hidden className="h-4 w-4 animate-spin" />} Configurar verificación en dos pasos
        </Button>
      </div>
    );

  return (
    <div className="space-y-5">
      <ol className="list-decimal space-y-1 pl-5 text-sm text-ink">
        <li>Escanee el código QR con su aplicación.</li>
        <li>Ingrese el código de 6 dígitos que muestra la aplicación.</li>
      </ol>
      {/* QR en SVG generado por Supabase (data URL). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={data.qr} alt="Código QR para la aplicación de autenticación" className="h-48 w-48 rounded-lg border border-line bg-white p-2" />
      <p className="text-xs text-muted">
        ¿No puede escanear? Clave manual: <code className="break-all rounded bg-ice px-1.5 py-0.5 text-ink">{data.secret}</code>
      </p>
      <MfaVerifyForm factorId={data.factorId} next="/admin" />
    </div>
  );
}
