import { ImageResponse } from "next/og";
import { brand, positioning } from "@/lib/site";

export const runtime = "edge";

export const alt = `${brand.name} — sports marketing media`;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(155deg, #0a0e12 0%, #0f161d 40%, #121f28 100%)",
          padding: 64,
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 10,
              height: 48,
              background: "#5f8a82",
              borderRadius: 3,
            }}
          />
          <span style={{ fontSize: 26, fontWeight: 600, color: "#e8e4dc", letterSpacing: 3 }}>
            {brand.name.toUpperCase()}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 920 }}>
          <span style={{ fontSize: 18, color: "#7d8c96", textTransform: "uppercase", letterSpacing: 2 }}>
            College athletics · Social & creative
          </span>
          <span style={{ fontSize: 48, fontWeight: 600, color: "#e8e4dc", lineHeight: 1.12 }}>
            {positioning.heroHeadline}
          </span>
          <span style={{ fontSize: 22, color: "#8b939c", lineHeight: 1.45 }}>
            {positioning.oneLiner}
          </span>
        </div>
        <span style={{ fontSize: 17, color: "#7d8c96" }}>{brand.domain}</span>
      </div>
    ),
    { ...size },
  );
}
