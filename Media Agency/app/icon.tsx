import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#121a22",
          borderRadius: 6,
          border: "1px solid #2c3b47",
        }}
      >
        <span style={{ fontSize: 18, fontWeight: 700, color: "#5f8a82" }}>B</span>
      </div>
    ),
    { ...size },
  );
}
