import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { z } from "zod";
import { site } from "@/config/site";
import { anon, isDatabaseAvailable } from "@/server/db";

/** Esquemas de la configuración editable desde /admin/configuracion. */
export const contactSettingsSchema = z.object({
  phones: z.array(z.string().trim().regex(/^\d{7,12}$/, "Teléfono de 7 a 12 dígitos.")).min(1).max(4),
  emails: z.array(z.string().trim().toLowerCase().pipe(z.email("Correo inválido."))).min(1).max(4),
  whatsapp: z.string().trim().regex(/^57\d{10}$/, "Formato 57 + 10 dígitos, ej.: 573001234567."),
  address: z.object({
    street: z.string().trim().min(3).max(120),
    neighborhood: z.string().trim().max(80),
    city: z.string().trim().min(2).max(80),
    region: z.string().trim().min(2).max(80),
  }),
  businessHours: z.string().trim().max(300),
});
const url = z.union([z.literal(""), z.url("URL inválida (debe iniciar con https://).").startsWith("https://", "Use https://")]);
export const socialSettingsSchema = z.object({ facebook: url, instagram: url, linkedin: url, youtube: url });
export const assetsSettingsSchema = z.object({ institutionalVideoUrl: url, catalogPdfUrl: url, catalogPdfVersion: z.string().trim().max(20) });

export type ContactSettings = z.infer<typeof contactSettingsSchema>;
export type SocialSettings = z.infer<typeof socialSettingsSchema>;
export type AssetsSettings = z.infer<typeof assetsSettingsSchema>;

export interface SiteSettings {
  contact: ContactSettings;
  social: SocialSettings;
  assets: AssetsSettings;
}

export const DEFAULT_SETTINGS: SiteSettings = {
  contact: {
    phones: site.contact.phones.map((p) => p.number),
    emails: site.contact.emails.map((e) => e.address),
    whatsapp: site.contact.whatsapp,
    address: {
      street: site.contact.address.street,
      neighborhood: site.contact.address.neighborhood,
      city: site.contact.address.city,
      region: site.contact.address.region,
    },
    businessHours: "",
  },
  social: { facebook: "", instagram: "", linkedin: "", youtube: "" },
  assets: { institutionalVideoUrl: "", catalogPdfUrl: "", catalogPdfVersion: "" },
};

/**
 * Configuración pública (datos de contacto, redes, recursos). Cacheada y
 * etiquetada: al guardar en /admin se invalida con updateTag("settings").
 * Si la base no está disponible, usa los valores del brochure.
 */
export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheTag("settings");
  cacheLife("hours");
  if (!isDatabaseAvailable()) return DEFAULT_SETTINGS;
  try {
    const rows = await anon((tx) => tx.query<{ key: string; value: unknown }>("select key, value from public.settings"));
    const get = (k: string) => rows.find((r) => r.key === k)?.value;
    const c = contactSettingsSchema.safeParse(get("site.contact"));
    const s = socialSettingsSchema.safeParse(get("site.social"));
    const a = assetsSettingsSchema.safeParse(get("site.assets"));
    return {
      contact: c.success ? c.data : DEFAULT_SETTINGS.contact,
      social: s.success ? s.data : DEFAULT_SETTINGS.social,
      assets: a.success ? a.data : DEFAULT_SETTINGS.assets,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export const settingsAddress = (c: ContactSettings) => `${c.address.street}, ${c.address.neighborhood}, ${c.address.city}, ${c.address.region}, Colombia`;
