import { ImageResponse } from "next/og";
import { holding } from "@/config/group";
import { ogSize } from "@/components/seo/og";

export const alt = `${holding.name} — ${holding.claim}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0E1726", color: "#F6F3EE", padding: 80 }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 56, letterSpacing: 18, fontWeight: 700 }}>MAXAR</div>
          <div style={{ fontSize: 20, letterSpacing: 12, color: "#A9824C", marginTop: 6 }}>HOLDING GROUP</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05, maxWidth: 950 }}>{holding.claim}</div>
          <div style={{ fontSize: 28, color: "#A9824C", marginTop: 28 }}>Innovamos. Crecemos. Transformamos.</div>
          <div style={{ fontSize: 24, color: "rgba(246,243,238,0.6)", marginTop: 36 }}>MAXIFARMA · D&M Dotaciones Médicas y Suministros</div>
        </div>
      </div>
    ),
    size,
  );
}
