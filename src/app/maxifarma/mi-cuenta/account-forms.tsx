"use client";

import { registerOrganization, updateConsents, updateProfile } from "@/server/account/actions";
import { ActionForm } from "@/components/admin/action-form";
import { FormField, inputCls } from "@/components/ui/form";

const ORG_STATUS: Record<string, string> = { pendiente: "En validación", aprobada: "Aprobada", rechazada: "No aprobada", suspendida: "Suspendida" };

export function AccountForms({
  profile,
  consents,
  orgs,
}: {
  profile: { fullName: string; phone: string };
  consents: Record<string, boolean>;
  orgs: { legal_name: string; nit: string; status: string }[];
}) {
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      <section className="rounded-lg border border-line bg-white p-6" aria-labelledby="perfil">
        <h2 id="perfil" className="font-bold text-navy">Datos personales</h2>
        <ActionForm action={updateProfile} className="mt-4">
          {(e) => (
            <div className="space-y-4">
              <FormField name="fullName" label="Nombre completo" error={e.fullName}>
                {(a) => <input {...a} defaultValue={profile.fullName} autoComplete="name" className={inputCls} />}
              </FormField>
              <FormField name="phone" label="Teléfono" optional error={e.phone}>
                {(a) => <input {...a} defaultValue={profile.phone} type="tel" autoComplete="tel" className={inputCls} />}
              </FormField>
            </div>
          )}
        </ActionForm>
      </section>

      <section className="rounded-lg border border-line bg-white p-6" aria-labelledby="prefs">
        <h2 id="prefs" className="font-bold text-navy">Preferencias de comunicación</h2>
        <p className="mt-1 text-sm text-muted">Puede cambiarlas en cualquier momento. Nunca usamos datos de salud para publicidad.</p>
        <ActionForm action={updateConsents} className="mt-4">
          {() => (
            <div className="space-y-3 text-sm">
              <label className="flex items-start gap-3">
                <input type="checkbox" name="comunicaciones_comerciales" defaultChecked={consents.comunicaciones_comerciales} className="mt-0.5 h-5 w-5 accent-navy" />
                Recibir comunicaciones comerciales por correo.
              </label>
              <label className="flex items-start gap-3">
                <input type="checkbox" name="boletin" defaultChecked={consents.boletin} className="mt-0.5 h-5 w-5 accent-navy" />
                Recibir el boletín institucional.
              </label>
            </div>
          )}
        </ActionForm>
      </section>

      <section className="rounded-lg border border-line bg-white p-6 lg:col-span-2" aria-labelledby="inst">
        <h2 id="inst" className="font-bold text-navy">Acceso institucional</h2>
        {orgs.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {orgs.map((o) => (
              <li key={o.nit} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-ice px-4 py-3 text-sm">
                <span className="font-semibold text-ink">{o.legal_name} · NIT {o.nit}</span>
                <span className="font-semibold text-navy">{ORG_STATUS[o.status] ?? o.status}</span>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p className="mt-1 text-sm text-muted">¿Compra para una IPS, clínica o empresa? Registre su institución; nuestro equipo la validará y le asignará un asesor.</p>
            <ActionForm action={registerOrganization} submitLabel="Solicitar acceso institucional" className="mt-4">
              {(e) => (
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField name="legalName" label="Razón social" error={e.legalName}>
                    {(a) => <input {...a} autoComplete="organization" className={inputCls} />}
                  </FormField>
                  <FormField name="nit" label="NIT" error={e.nit} hint="Ej.: 900123456-7">
                    {(a) => <input {...a} inputMode="numeric" className={inputCls} />}
                  </FormField>
                  <FormField name="orgCity" label="Ciudad" error={e.orgCity}>
                    {(a) => <input {...a} className={inputCls} />}
                  </FormField>
                  <FormField name="orgPhone" label="Teléfono" error={e.orgPhone}>
                    {(a) => <input {...a} type="tel" className={inputCls} />}
                  </FormField>
                  <FormField name="orgEmail" label="Correo de compras" error={e.orgEmail} className="sm:col-span-2">
                    {(a) => <input {...a} type="email" className={inputCls} />}
                  </FormField>
                </div>
              )}
            </ActionForm>
          </>
        )}
      </section>
    </div>
  );
}
