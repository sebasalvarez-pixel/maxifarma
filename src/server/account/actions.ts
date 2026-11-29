"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireUser, withUser } from "@/server/auth/session";
import type { FormState } from "@/server/auth/actions";

const fields = (e: z.ZodError) => Object.fromEntries(e.issues.map((i) => [String(i.path[0]), i.message]));

export async function updateProfile(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser();
  const p = z
    .object({
      fullName: z.string().trim().min(3, "Ingrese su nombre completo.").max(120),
      phone: z.union([z.literal(""), z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/, "Teléfono inválido.")]),
    })
    .safeParse({ fullName: fd.get("fullName"), phone: fd.get("phone") ?? "" });
  if (!p.success) return { status: "error", message: "Revise los datos.", fields: fields(p.error) };
  await withUser(user, (tx) => tx.query("update public.profiles set full_name = $1, phone = $2 where id = auth.uid()", [p.data.fullName, p.data.phone || null]));
  revalidatePath("/maxifarma/mi-cuenta");
  return { status: "ok", message: "Datos actualizados." };
}

/** Preferencias de comunicación: cada cambio se registra (no se sobrescribe el historial). */
export async function updateConsents(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser();
  const wanted = { comunicaciones_comerciales: fd.get("comunicaciones_comerciales") === "on", boletin: fd.get("boletin") === "on" };
  await withUser(user, async (tx) => {
    const current = await tx.query<{ purpose: string; granted: boolean }>(
      "select distinct on (purpose) purpose, granted from public.customer_consents where user_id = auth.uid() order by purpose, created_at desc",
    );
    for (const [purpose, granted] of Object.entries(wanted)) {
      const now = current.find((c) => c.purpose === purpose)?.granted ?? false;
      if (now !== granted) await tx.query("insert into public.customer_consents (user_id, purpose, granted) values (auth.uid(), $1, $2)", [purpose, granted]);
    }
  });
  revalidatePath("/maxifarma/mi-cuenta");
  return { status: "ok", message: "Preferencias guardadas." };
}

export async function registerOrganization(_: FormState, fd: FormData): Promise<FormState> {
  const user = await requireUser();
  const p = z
    .object({
      legalName: z.string().trim().min(2, "Ingrese la razón social.").max(160),
      nit: z.string().trim().regex(/^\d{8,10}(-?\d)?$/, "NIT inválido. Ej.: 900123456-7"),
      orgCity: z.string().trim().min(2, "Ingrese la ciudad.").max(80),
      orgPhone: z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/, "Teléfono inválido."),
      orgEmail: z.string().trim().toLowerCase().pipe(z.email("Correo inválido.")),
    })
    .safeParse(Object.fromEntries(["legalName", "nit", "orgCity", "orgPhone", "orgEmail"].map((k) => [k, fd.get(k) ?? ""])));
  if (!p.success) return { status: "error", message: "Revise los datos.", fields: fields(p.error) };
  try {
    await withUser(user, async (tx) => {
      const [org] = await tx.query<{ id: string }>(
        "insert into public.organizations (legal_name, nit, city, phone, email, created_by) values ($1,$2,$3,$4,$5, auth.uid()) returning id",
        [p.data.legalName, p.data.nit, p.data.orgCity, p.data.orgPhone, p.data.orgEmail],
      );
      await tx.query("insert into public.organization_members (organization_id, user_id, member_role) values ($1, auth.uid(), 'administrador')", [org.id]);
    });
  } catch (e) {
    const m = e instanceof Error ? e.message : "";
    if (/duplicate|unique/i.test(m)) return { status: "error", message: "Ese NIT ya está registrado. Si pertenece a su institución, contáctenos.", fields: { nit: "NIT ya registrado." } };
    return { status: "error", message: "No fue posible registrar la institución." };
  }
  revalidatePath("/maxifarma/mi-cuenta");
  return { status: "ok", message: "Solicitud enviada. Le avisaremos cuando su institución sea validada." };
}
