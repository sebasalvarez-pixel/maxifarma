import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { site } from "@/config/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.legalName} — Soluciones farmacéuticas`,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.shortName,
  icons: { icon: "/branding/maxifarma-isotipo.svg" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: site.legalName,
    title: site.tagline,
    description: site.description,
  },
  robots: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true" ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#202656",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${manrope.variable} no-js h-full antialiased`} suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* Quita .no-js antes del primer pintado para que [data-reveal] funcione solo con JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.remove('no-js')" }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
