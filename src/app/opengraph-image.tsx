import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#181818",
          color: "#F4F3EF",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 4 }}>ALISA LAMINA</div>
        <div style={{ fontSize: 92, lineHeight: 0.9, display: "flex", flexDirection: "column" }}>
          <span>Ideas into</span>
          <span>reality.</span>
        </div>
        <div style={{ fontSize: 22, letterSpacing: 3 }}>DESIGN / AI / INNOVATION</div>
      </div>
    ),
    size,
  );
}
