import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { ogSize, publicDataUri } from "@/components/seo/og";

export const alt = `${site.legalName} — ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const logo = await publicDataUri("branding/maxifarma-logo.svg", "image/svg+xml");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 64, background: "#FFFFFF", padding: 80 }}>
        <div style={{ display: "flex", background: "#F5F8FB", borderRadius: 24, padding: 40 }}>
          <img src={logo} width={332} height={316} alt="" />
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 58, fontWeight: 700, color: "#202656", lineHeight: 1.08 }}>{site.tagline}</div>
          <div style={{ width: 90, height: 6, background: "#F04F52", marginTop: 28 }} />
          <div style={{ fontSize: 26, color: "#5b687d", marginTop: 26 }}>{site.description}</div>
        </div>
      </div>
    ),
    size,
  );
}
