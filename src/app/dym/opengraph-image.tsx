import { ImageResponse } from "next/og";
import { dym } from "@/config/dym";
import { ogSize, publicDataUri } from "@/components/seo/og";

export const alt = "D&M Dotaciones Médicas y Suministros S.A.S. — Portafolio de productos y servicios";
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const logo = await publicDataUri("brands/dym/logo-blanco.png", "image/png");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0C3B54", color: "#fff", padding: 72, position: "relative" }}>
        <img src={logo} width={400} height={150} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1 }}>PORTAFOLIO</div>
          <div style={{ fontSize: 44, fontWeight: 700, color: "#1E9CD7", marginTop: 8 }}>DE PRODUCTOS Y SERVICIOS</div>
          <div style={{ width: 90, height: 8, background: "#8FBE3F", marginTop: 26 }} />
          <div style={{ fontSize: 26, color: "rgba(255,255,255,0.8)", marginTop: 26, maxWidth: 900 }}>{`«${dym.concept}»`}</div>
        </div>
      </div>
    ),
    size,
  );
}
