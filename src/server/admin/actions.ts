"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireStaff, withUser } from "@/server/auth/session";
import { ROLES, type AppRole } from "@/domain/rbac";
import { assetsSettingsSchema, contactSettingsSchema, socialSettingsSchema } from "@/server/settings";
import type { FormState } from "@/server/auth/actions";

const fail = (message: string, fields?: Record<string, string>): FormState => ({ status: "error", message, fields });
const zfields = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [i.path.join("."), i.message]));
const uuid = z.uuid();
const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const opt = (v: string) => (v === "" ? null : v);

/** Traduce errores de Postgres a mensajes útiles sin filtrar detalles internos. */
function dbError(e: unknown): FormState {
  const m = e instanceof Error ? e.message : "";
  if (/aprobación de un perfil autorizado/.test(m)) return fail("Su rol no puede publicar. Envíe el contenido a revisión para que un perfil autorizado lo apruebe.");
  if (/último superadministrador/.test(m)) return fail("No se puede retirar el último superadministrador.");
  if (/duplicate key|unique/i.test(m)) return fail("Ya existe un registro con ese identificador.");
  if (/row-level security|permission denied/i.test(m)) return fail("No tiene permiso para realizar esta operación.");
  console.error(JSON.stringify({ evt: "admin_action_failed", code: (e as { code?: string })?.code }));
  return fail("No fue posible guardar los cambios. Intente de nuevo.");
}

/* ─────────── Solicitudes ─────────── */
export async function updateContactRequest(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireStaff("solicitudes.gestionar");
  const p = z
    .object({ id: uuid, status: z.enum(["nuevo", "en_gestion", "cerrado"]), notes: z.string().max(3000), assign: z.enum(["", "me"]) })
    .safeParse({ id: str(fd, "id"), status: str(fd, "status"), notes: str(fd, "notes"), assign: str(fd, "assign") });
  if (!p.success) return fail("Datos inválidos.");
  try {
    await withUser(user, (tx) =>
      tx.query(
        "update public.contact_requests set status = $2, internal_notes = $3, assigned_to = case when $4 then auth.uid() else assigned_to end where id = $1",
        [p.data.id, p.data.status, opt(p.data.notes), p.data.assign === "me"],
      ),
    );
  } catch (e) {
    return dbError(e);
  }
  revalidatePath("/admin/solicitudes");
  return { status: "ok", message: "Solicitud actualizada." };
}

/* ─────────── Instituciones ─────────── */
export async function reviewOrganization(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireStaff("instituciones.gestionar");
  const p = z
    .object({
      id: uuid,
      status: z.enum(["pendiente", "aprobada", "rechazada", "suspendida"]),
      advisor: z.union([z.literal(""), uuid]),
      terms: z.string().max(2000),
      notes: z.string().max(2000),
    })
    .safeParse({ id: str(fd, "id"), status: str(fd, "status"), advisor: str(fd, "advisor"), terms: str(fd, "terms"), notes: str(fd, "notes") });
  if (!p.success) return fail("Datos inválidos.");
  try {
    await withUser(user, (tx) =>
      tx.query(
        `update public.organizations set status = $2, advisor_id = $3, commercial_terms = $4, review_notes = $5,
           reviewed_by = auth.uid(), reviewed_at = now() where id = $1`,
        [p.data.id, p.data.status, opt(p.data.advisor), opt(p.data.terms), opt(p.data.notes)],
      ),
    );
  } catch (e) {
    return dbError(e);
  }
  revalidatePath("/admin/instituciones");
  return { status: "ok", message: "Institución actualizada." };
}

/* ─────────── Usuarios y roles ─────────── */
export async function setUserRole(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireStaff("usuarios.gestionar");
  const p = z
    .object({ userId: uuid, role: z.enum(ROLES as unknown as [AppRole, ...AppRole[]]), op: z.enum(["grant", "revoke"]) })
    .safeParse({ userId: str(fd, "userId"), role: str(fd, "role"), op: str(fd, "op") });
  if (!p.success) return fail("Datos inválidos.");
  if (p.data.userId === user.id && p.data.op === "revoke" && p.data.role === "superadmin") return fail("No puede retirarse su propio rol de superadministrador.");
  try {
    await withUser(user, (tx) =>
      p.data.op === "grant"
        ? tx.query("insert into public.role_assignments (user_id, role, granted_by) values ($1, $2, auth.uid()) on conflict do nothing", [p.data.userId, p.data.role])
        : tx.query("delete from public.role_assignments where user_id = $1 and role = $2", [p.data.userId, p.data.role]),
    );
  } catch (e) {
    return dbError(e);
  }
  revalidatePath("/admin/usuarios");
  return { status: "ok", message: p.data.op === "grant" ? "Rol asignado." : "Rol retirado." };
}

export async function setUserStatus(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireStaff("usuarios.gestionar");
  const p = z.object({ userId: uuid, status: z.enum(["activo", "suspendido"]) }).safeParse({ userId: str(fd, "userId"), status: str(fd, "status") });
  if (!p.success) return fail("Datos inválidos.");
  if (p.data.userId === user.id) return fail("No puede suspender su propia cuenta.");
  try {
    await withUser(user, (tx) => tx.query("update public.profiles set status = $2 where id = $1", [p.data.userId, p.data.status]));
  } catch (e) {
    return dbError(e);
  }
  revalidatePath("/admin/usuarios");
  return { status: "ok", message: p.data.status === "suspendido" ? "Cuenta suspendida." : "Cuenta reactivada." };
}

/* ─────────── Configuración ─────────── */
export async function saveSettings(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireStaff("configuracion.gestionar");
  const list = (k: string) => str(fd, k).split(/[\n,]/).map((s) => s.trim()).filter(Boolean);
  const contact = contactSettingsSchema.safeParse({
    phones: list("phones"),
    emails: list("emails"),
    whatsapp: str(fd, "whatsapp"),
    address: { street: str(fd, "street"), neighborhood: str(fd, "neighborhood"), city: str(fd, "city"), region: str(fd, "region") },
    businessHours: str(fd, "businessHours"),
  });
  const social = socialSettingsSchema.safeParse({ facebook: str(fd, "facebook"), instagram: str(fd, "instagram"), linkedin: str(fd, "linkedin"), youtube: str(fd, "youtube") });
  const assets = assetsSettingsSchema.safeParse({
    institutionalVideoUrl: str(fd, "institutionalVideoUrl"),
    catalogPdfUrl: str(fd, "catalogPdfUrl"),
    catalogPdfVersion: str(fd, "catalogPdfVersion"),
  });
  if (!contact.success || !social.success || !assets.success) {
    const fields = {
      ...(contact.success ? {} : zfields(contact.error)),
      ...(social.success ? {} : zfields(social.error)),
      ...(assets.success ? {} : zfields(assets.error)),
    };
    return fail("Revise los campos señalados.", fields);
  }
  try {
    await withUser(user, async (tx) => {
      for (const [key, value] of [["site.contact", contact.data], ["site.social", social.data], ["site.assets", assets.data]] as const) {
        await tx.query(
          `insert into public.settings (key, value, is_public, updated_by) values ($1, $2::jsonb, true, auth.uid())
           on conflict (key) do update set value = excluded.value, updated_by = auth.uid()`,
          [key, JSON.stringify(value)],
        );
      }
    });
  } catch (e) {
    return dbError(e);
  }
  updateTag("settings"); // el sitio público refleja el cambio de inmediato
  return { status: "ok", message: "Configuración guardada. Los cambios ya se ven en el sitio." };
}

/* ─────────── Contenidos: banners ─────────── */
const bannerSchema = z.object({
  title: z.string().trim().min(3, "Mínimo 3 caracteres.").max(120),
  body: z.string().trim().max(300),
  cta_label: z.string().trim().max(40),
  cta_href: z.union([z.literal(""), z.string().regex(/^(\/|https:\/\/)/, "Use una ruta interna (/…) o https://")]),
  placement: z.enum(["inicio_anuncio", "inicio_destacado"]),
  priority: z.coerce.number().int().min(0).max(100),
  starts_at: z.string(),
  ends_at: z.string(),
  status: z.enum(["borrador", "publicado", "archivado"]),
});
const toTs = (v: string) => (v ? new Date(`${v}T00:00:00-05:00`).toISOString() : null);

export async function saveBanner(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireStaff("contenidos.gestionar");
  const id = str(fd, "id");
  const p = bannerSchema.safeParse(Object.fromEntries(["title", "body", "cta_label", "cta_href", "placement", "priority", "starts_at", "ends_at", "status"].map((k) => [k, str(fd, k)])));
  if (!p.success) return fail("Revise los campos señalados.", zfields(p.error));
  const d = p.data;
  if (d.starts_at && d.ends_at && d.ends_at <= d.starts_at) return fail("La fecha final debe ser posterior a la inicial.", { ends_at: "Debe ser posterior al inicio." });
  const vals = [d.title, opt(d.body), opt(d.cta_label), opt(d.cta_href), d.placement, d.priority, toTs(d.starts_at), toTs(d.ends_at), d.status];
  try {
    await withUser(user, (tx) =>
      id
        ? tx.query(
            `update public.cms_banners set title=$2, body=$3, cta_label=$4, cta_href=$5, placement=$6, priority=$7, starts_at=$8, ends_at=$9, status=$10 where id = $1`,
            [id, ...vals],
          )
        : tx.query(
            `insert into public.cms_banners (title, body, cta_label, cta_href, placement, priority, starts_at, ends_at, status, created_by)
             values ($1,$2,$3,$4,$5,$6,$7,$8,$9, auth.uid())`,
            vals,
          ),
    );
  } catch (e) {
    return dbError(e);
  }
  updateTag("banners");
  redirect("/admin/contenidos/banners?ok=1");
}

export async function deleteBanner(fd: FormData) {
  const user = await requireStaff("contenidos.gestionar");
  const id = uuid.safeParse(str(fd, "id"));
  if (id.success) await withUser(user, (tx) => tx.query("delete from public.cms_banners where id = $1", [id.data]));
  updateTag("banners");
  redirect("/admin/contenidos/banners");
}

/* ─────────── Contenidos: artículos ─────────── */
const postSchema = z.object({
  title: z.string().trim().min(5, "Mínimo 5 caracteres.").max(160),
  slug: z.string().trim().toLowerCase().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Solo minúsculas, números y guiones.").max(120),
  excerpt: z.string().trim().max(300),
  body: z.string().max(50000),
  brand: z.enum(["maxar", "maxifarma", "dym"]),
  category: z.enum(["noticias", "innovacion", "tecnologia", "compania", "educacion", "responsabilidad_social"]),
  status: z.enum(["borrador", "en_revision", "publicado", "archivado"]),
  seo_title: z.string().trim().max(70),
  seo_description: z.string().trim().max(170),
});

export async function savePost(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireStaff("contenidos.gestionar");
  const id = str(fd, "id");
  const raw = Object.fromEntries(["title", "slug", "excerpt", "brand", "category", "status", "seo_title", "seo_description"].map((k) => [k, str(fd, k)]));
  const p = postSchema.safeParse({ ...raw, body: String(fd.get("body") ?? "") });
  if (!p.success) return fail("Revise los campos señalados.", zfields(p.error));
  const d = p.data;
  if (d.status === "publicado" && !user.permissions.has("contenidos.publicar")) {
    return fail("Su rol no puede publicar. Seleccione «En revisión» para que un perfil autorizado lo apruebe.", { status: "Requiere aprobación." });
  }
  const vals = [d.title, d.slug, d.excerpt, d.body, d.category, d.status, opt(d.seo_title), opt(d.seo_description), d.brand];
  try {
    await withUser(user, (tx) =>
      id
        ? tx.query(
            `update public.blog_posts set title=$2, slug=$3, excerpt=$4, body=$5, category=$6, status=$7, seo_title=$8, seo_description=$9, brand=$10 where id = $1`,
            [id, ...vals],
          )
        : tx.query(
            `insert into public.blog_posts (title, slug, excerpt, body, category, status, seo_title, seo_description, brand, author_id)
             values ($1,$2,$3,$4,$5,$6,$7,$8,$9, auth.uid())`,
            vals,
          ),
    );
  } catch (e) {
    return dbError(e);
  }
  updateTag("posts");
  redirect("/admin/contenidos/articulos?ok=1");
}

/* ─────────── Notificaciones ─────────── */
export async function markNotificationsRead() {
  const user = await requireStaff();
  await withUser(user, (tx) => tx.query("update public.notifications set read_at = now() where user_id = auth.uid() and read_at is null"));
  revalidatePath("/admin", "layout");
}
