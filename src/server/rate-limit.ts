import "server-only";

/**
 * Rate limit en memoria por clave (IP). Suficiente para una sola instancia.
 * En Fase 2 se sustituye por un contador en Postgres/Redis para entornos
 * con múltiples instancias.
 */
const buckets = new Map<string, number[]>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000, now = Date.now()) {
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    buckets.set(key, recent);
    return { ok: false as const, retryAfterMs: windowMs - (now - recent[0]) };
  }
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 5000) buckets.clear();
  return { ok: true as const };
}
