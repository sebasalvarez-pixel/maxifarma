import "server-only";

/**
 * Acceso a datos con UNA estrategia: SQL parametrizado + RLS de Postgres.
 *
 * - Producción/staging: Postgres de Supabase vía DATABASE_URL (postgres.js).
 * - Desarrollo sin DATABASE_URL: PGlite (Postgres en WASM) con las MISMAS
 *   migraciones de /supabase, persistido en .data/pglite.
 *
 * Toda consulta de usuario corre dentro de `asUser`, que fija el rol de Postgres
 * (anon/authenticated) y los claims del JWT para que RLS decida qué filas se ven.
 */

export interface Tx {
  query<T = Record<string, unknown>>(text: string, params?: unknown[]): Promise<T[]>;
}
interface Driver {
  transaction<T>(fn: (tx: Tx) => Promise<T>): Promise<T>;
  kind: "postgres" | "pglite";
}

export type Claims = { role: "anon" } | { role: "authenticated"; sub: string; email?: string };

const g = globalThis as unknown as { __mxDriver?: Promise<Driver | null> };

export const databaseMode = (): "postgres" | "pglite" | "none" => {
  if (process.env.DATABASE_URL) return "postgres";
  if (process.env.NODE_ENV !== "production" && process.env.APP_ENV !== "production") return "pglite";
  return "none";
};

async function createDriver(): Promise<Driver | null> {
  const mode = databaseMode();
  if (mode === "postgres") {
    const { default: postgres } = await import("postgres");
    // prepare:false es compatible con el pooler de Supabase en modo transacción.
    const sql = postgres(process.env.DATABASE_URL!, { prepare: false, max: 5, idle_timeout: 20 });
    return {
      kind: "postgres",
      transaction: (fn) =>
        sql.begin((t) => fn({ query: async (text, params = []) => (await t.unsafe(text, params as never[])) as never })) as never,
    };
  }
  if (mode === "pglite") {
    const { openDevDatabase } = await import("./dev/pglite");
    const db = await openDevDatabase();
    return {
      kind: "pglite",
      transaction: (fn) => db.transaction((t) => fn({ query: async (text, params) => (await t.query(text, params)).rows as never })),
    };
  }
  return null;
}

export async function getDriver(): Promise<Driver | null> {
  g.__mxDriver ??= createDriver().catch((e) => {
    g.__mxDriver = undefined;
    throw e;
  });
  return g.__mxDriver;
}

export class DatabaseUnavailableError extends Error {
  constructor() {
    super("Base de datos no configurada");
  }
}

/** Ejecuta `fn` con la identidad indicada; RLS aplica a cada consulta. */
export async function asUser<T>(claims: Claims, fn: (tx: Tx) => Promise<T>): Promise<T> {
  const driver = await getDriver();
  if (!driver) throw new DatabaseUnavailableError();
  return driver.transaction(async (tx) => {
    await tx.query("select set_config('request.jwt.claims', $1, true)", [JSON.stringify(claims)]);
    await tx.query(claims.role === "anon" ? "set local role anon" : "set local role authenticated");
    return fn(tx);
  });
}

export const anon = <T>(fn: (tx: Tx) => Promise<T>) => asUser({ role: "anon" }, fn);
export const isDatabaseAvailable = () => databaseMode() !== "none";
