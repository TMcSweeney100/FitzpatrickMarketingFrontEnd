import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}. Put your business on the map.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function ShareImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#111317", color: "#ffffff" }}>
        <div style={{ fontSize: 120, lineHeight: 1, letterSpacing: -4, maxWidth: 1000 }}>Put your business on the map.</div>
        <div style={{ fontSize: 40 }}>{site.name}</div>
      </div>
    ),
    size,
  );
}
