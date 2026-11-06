"use client";

import { saveSettings } from "@/server/admin/actions";
import type { AssetsSettings, ContactSettings, SocialSettings } from "@/server/settings";
import { ActionForm } from "@/components/admin/action-form";
import { FormField, inputCls } from "@/components/ui/form";

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-lg border border-line bg-white p-6">
      <legend className="px-1 text-sm font-bold uppercase tracking-wider text-muted">{title}</legend>
      <div className="grid gap-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function SettingsForm({ contact, social, assets }: { contact: ContactSettings; social: SocialSettings; assets: AssetsSettings }) {
  return (
    <ActionForm action={saveSettings} submitLabel="Guardar configuración" className="space-y-6">
      {(e) => {
        const err = (k: string) => e[k] ?? Object.entries(e).find(([key]) => key.startsWith(`${k}.`))?.[1];
        return (
          <>
            <Group title="Contacto">
              <FormField name="phones" label="Teléfonos" hint="Uno por línea, solo dígitos." error={err("phones")}>
                {(a) => <textarea {...a} rows={2} defaultValue={contact.phones.join("\n")} className={inputCls} />}
              </FormField>
              <FormField name="emails" label="Correos" hint="Uno por línea." error={err("emails")}>
                {(a) => <textarea {...a} rows={2} defaultValue={contact.emails.join("\n")} className={inputCls} />}
              </FormField>
              <FormField name="whatsapp" label="WhatsApp" hint="57 + número, ej.: 573053979307" error={err("whatsapp")}>
                {(a) => <input {...a} defaultValue={contact.whatsapp} inputMode="numeric" className={inputCls} />}
              </FormField>
              <FormField name="businessHours" label="Horario de atención" optional hint="Si queda vacío no se muestra horario." error={err("businessHours")}>
                {(a) => <input {...a} defaultValue={contact.businessHours} placeholder="Lunes a viernes 8:00 a. m. – 5:00 p. m." className={inputCls} />}
              </FormField>
              <FormField name="street" label="Dirección" error={err("address")}>
                {(a) => <input {...a} defaultValue={contact.address.street} className={inputCls} />}
              </FormField>
              <FormField name="neighborhood" label="Barrio">
                {(a) => <input {...a} defaultValue={contact.address.neighborhood} className={inputCls} />}
              </FormField>
              <FormField name="city" label="Ciudad">
                {(a) => <input {...a} defaultValue={contact.address.city} className={inputCls} />}
              </FormField>
              <FormField name="region" label="Departamento">
                {(a) => <input {...a} defaultValue={contact.address.region} className={inputCls} />}
              </FormField>
            </Group>
            <Group title="Redes sociales (vacío = no se muestra)">
              {(["facebook", "instagram", "linkedin", "youtube"] as const).map((k) => (
                <FormField key={k} name={k} label={k[0].toUpperCase() + k.slice(1)} optional error={err(k)}>
                  {(a) => <input {...a} type="url" defaultValue={social[k]} placeholder="https://" className={inputCls} />}
                </FormField>
              ))}
            </Group>
            <Group title="Recursos institucionales">
              <FormField name="institutionalVideoUrl" label="Video institucional (URL)" optional error={err("institutionalVideoUrl")}>
                {(a) => <input {...a} type="url" defaultValue={assets.institutionalVideoUrl} placeholder="https://" className={inputCls} />}
              </FormField>
              <FormField name="catalogPdfUrl" label="Catálogo institucional PDF (URL)" optional error={err("catalogPdfUrl")}>
                {(a) => <input {...a} type="url" defaultValue={assets.catalogPdfUrl} placeholder="https://" className={inputCls} />}
              </FormField>
              <FormField name="catalogPdfVersion" label="Versión del catálogo" optional error={err("catalogPdfVersion")}>
                {(a) => <input {...a} defaultValue={assets.catalogPdfVersion} placeholder="2026-11" className={inputCls} />}
              </FormField>
            </Group>
          </>
        );
      }}
    </ActionForm>
  );
}
