import { ImageResponse } from "next/og";
import { holding } from "@/config/group";
import { ogSize, publicDataUri } from "@/components/seo/og";

export const alt = `${holding.name} — ${holding.claim}`;
export const size = ogSize;
export const contentType = "image/png";

export default async function Image() {
  const [logo, photo] = await Promise.all([
    publicDataUri("brands/maxar/logo-blanco.png", "image/png"),
    publicDataUri("brands/maxar/fotos/equipo-interior.jpg", "image/jpeg"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#0F2040", color: "#fff" }}>
        <img src={photo} width={1200} height={800} alt="" style={{ position: "absolute", top: -60, left: 0, width: 1200, height: 800, objectFit: "cover", opacity: 0.35 }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, width: "100%" }}>
          <img src={logo} width={360} height={112} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.02, maxWidth: 980 }}>CONSTRUIMOS EMPRESAS QUE TRANSFORMAN VIDAS</div>
            <div style={{ width: 96, height: 8, background: "#DE3226", marginTop: 26 }} />
            <div style={{ fontSize: 28, color: "rgba(255,255,255,0.8)", marginTop: 24 }}>{`${holding.tagline} · MAXIFARMA · D&M Dotaciones`}</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
