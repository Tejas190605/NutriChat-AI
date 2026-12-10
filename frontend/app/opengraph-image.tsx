import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "NutriChat AI V3 — Know what's on your plate";
export const size = { width: 1200, height: 630 };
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
          padding: "64px",
          background: "#0F211B",
          color: "#FAF9F5",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "#183E32",
              border: "2px solid #9AD18B",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#9AD18B",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            N
          </div>
          <span style={{ fontSize: "30px", fontWeight: 700, color: "#FAF9F5" }}>
            NutriChat.
          </span>
          <span
            style={{
              marginLeft: "auto",
              padding: "8px 20px",
              borderRadius: "999px",
              background: "#D96B27",
              color: "#FFFFFF",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Food Intelligence Atelier
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
          <div style={{ fontSize: "70px", fontWeight: 600, lineHeight: 1.04, color: "#FAF9F5" }}>
            Know what&apos;s <span style={{ color: "#F49A55", fontStyle: "italic" }}>on your plate.</span>
          </div>
          <div style={{ fontSize: "26px", color: "#C5D4CA", lineHeight: 1.38 }}>
            Optical AI meal scanner, interactive Portion Lab, 30 verified base foods, 12+ nutrition charts, and WhatsApp workflow simulator.
          </div>
        </div>

        <div style={{ display: "flex", gap: "20px", fontSize: "19px", color: "#9AD18B", fontWeight: 600 }}>
          <span>● 6 Pre-Annotated Plates</span>
          <span>● 30/30 Unique Food Assets</span>
          <span>● 25 Scenarios &amp; No Sign-Up Demo</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
