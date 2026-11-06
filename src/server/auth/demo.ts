import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";

/** Sesión de demostración (solo desarrollo): cookie firmada con HMAC. */
export const DEMO_COOKIE = "mx-demo-session";
const g = globalThis as unknown as { __mxDemoSecret?: string };
const secret = () => process.env.DEMO_AUTH_SECRET || (g.__mxDemoSecret ??= randomBytes(32).toString("hex"));

const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("base64url");

export const encodeDemoSession = (userId: string) => `${userId}.${sign(userId)}`;

export function decodeDemoSession(raw: string | undefined): string | null {
  if (!raw) return null;
  const i = raw.lastIndexOf(".");
  if (i < 0) return null;
  const id = raw.slice(0, i);
  const a = Buffer.from(raw.slice(i + 1));
  const b = Buffer.from(sign(id));
  return a.length === b.length && timingSafeEqual(a, b) ? id : null;
}
