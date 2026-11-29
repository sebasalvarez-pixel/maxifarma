import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

/**
 * CSP estricta para la Fase 1. Se amplía de forma explícita cuando se integren
 * Supabase, Wompi y GA4 (con consentimiento).
 */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.google.com",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // PGlite (WASM) y postgres.js se cargan desde node_modules, sin empaquetar.
  serverExternalPackages: ["@electric-sql/pglite", "postgres"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  /** Rutas anteriores de MAXIFARMA (antes en la raíz): redirección permanente a /maxifarma. */
  async redirects() {
    const roots = ["nosotros", "soluciones", "especialidades", "catalogo", "producto", "carrito", "instituciones", "cotizar", "contacto", "recursos", "legal", "ingresar", "registro", "recuperar", "restablecer-clave", "mi-cuenta"];
    return [
      { source: "/maxifarma/legal/pqr", destination: "/pqrs?empresa=maxifarma", permanent: true },
      ...roots.flatMap((r) => [
      { source: `/${r}`, destination: `/maxifarma/${r}`, permanent: true },
      { source: `/${r}/:path*`, destination: `/maxifarma/${r}/:path*`, permanent: true },
    ]),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },
};

export default nextConfig;
