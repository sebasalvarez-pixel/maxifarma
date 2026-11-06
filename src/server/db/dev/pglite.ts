import "server-only";
import { readdir, readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";

/**
 * Base de datos de desarrollo. Aplica en orden: stub de auth → migraciones de
 * /supabase/migrations → seed.sql → usuarios demo. Registra lo aplicado para no
 * repetirlo. NUNCA se usa en producción (ver databaseMode()).
 */
export async function openDevDatabase(dataDir: string | undefined = process.env.PGLITE_DATA_DIR ?? path.join(process.cwd(), ".data", "pglite")) {
  if (dataDir !== "memory://") await mkdir(dataDir, { recursive: true });
  const db = await PGlite.create(dataDir === "memory://" ? undefined : dataDir);
  await migrate(db);
  return db;
}

export async function migrate(db: PGlite, root = process.cwd()) {
  const here = path.join(root, "src", "server", "db", "dev");
  await db.exec(await readFile(path.join(here, "auth-stub.sql"), "utf8"));
  await db.exec("create schema if not exists dev; create table if not exists dev.applied (name text primary key, at timestamptz default now());");

  const migDir = path.join(root, "supabase", "migrations");
  const files = (await readdir(migDir)).filter((f) => f.endsWith(".sql")).sort();
  const steps = [
    ...files.map((f) => ({ name: f, file: path.join(migDir, f) })),
    { name: "seed.sql", file: path.join(root, "supabase", "seed.sql") },
    { name: "demo-users.sql", file: path.join(here, "demo-users.sql") },
  ];
  const done = new Set((await db.query<{ name: string }>("select name from dev.applied")).rows.map((r) => r.name));
  for (const s of steps) {
    if (done.has(s.name)) continue;
    const sql = await readFile(s.file, "utf8");
    await db.transaction(async (tx) => {
      await tx.exec(sql);
      await tx.query("insert into dev.applied (name) values ($1)", [s.name]);
    });
  }
}
