import { PGlite } from "@electric-sql/pglite";
import { migrate } from "@/server/db/dev/pglite";

export const U = {
  superadmin: "00000000-0000-4000-8000-000000000001",
  regente: "00000000-0000-4000-8000-000000000002",
  comercial: "00000000-0000-4000-8000-000000000003",
  marketing: "00000000-0000-4000-8000-000000000004",
  cliente: "00000000-0000-4000-8000-000000000005",
};

export async function freshDb() {
  const db = await PGlite.create();
  await migrate(db, process.cwd());
  return db;
}

/** Ejecuta como un usuario (o anónimo) con RLS activa, igual que la app. */
export async function as<T = Record<string, unknown>>(db: PGlite, sub: string | null, text: string, params: readonly unknown[] = []) {
  return db.transaction(async (tx) => {
    await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(sub ? { role: "authenticated", sub } : { role: "anon" })]);
    await tx.query(sub ? "set local role authenticated" : "set local role anon");
    return (await tx.query<T>(text, [...params])).rows;
  });
}
