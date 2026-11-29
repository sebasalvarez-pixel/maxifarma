import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { holding } from "@/config/group";
import { textSizeBootScript } from "@/components/ecosystem/text-size";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Tipografía de títulos de MAXAR (elegida por el cliente: Sora).
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(holding.url),
  title: {
    default: `${holding.name} — ${holding.claim}`,
    template: `%s | ${holding.name}`,
  },
  description: holding.intro,
  applicationName: holding.name,
  openGraph: { type: "website", locale: "es_CO", siteName: holding.name },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0F2040",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${manrope.variable} ${sora.variable} no-js h-full antialiased`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* Quita .no-js antes del primer pintado para que [data-reveal] funcione solo con JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
        {/* Aplica el tamaño de texto elegido por el visitante antes del primer pintado. */}
        <script dangerouslySetInnerHTML={{ __html: textSizeBootScript }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
