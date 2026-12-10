import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "NutriChat AI — Know what's on your plate";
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
          background: "linear-gradient(135deg, #F8F6EF 0%, #EFECE2 65%, #E4EEDB 100%)",
          color: "#17221D",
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
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#B6D7A8",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            N
          </div>
          <span style={{ fontSize: "28px", fontWeight: 700, color: "#183E32" }}>
            NutriChat AI
          </span>
          <span
            style={{
              marginLeft: "auto",
              padding: "8px 18px",
              borderRadius: "999px",
              background: "#183E32",
              color: "#F8F6EF",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            Interactive Food Intelligence
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "880px" }}>
          <div style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.08, color: "#17221D" }}>
            Know what&apos;s on your plate.
          </div>
          <div style={{ fontSize: "28px", lineHeight: 1.4, color: "#47554C" }}>
            Snap a meal, inspect detected dishes, scale portions dynamically, and explore 30-day nutrition analytics.
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          {["AI Meal Scanner", "Portion Lab", "30-Day Analytics", "WhatsApp Demo"].map((pill) => (
            <div
              key={pill}
              style={{
                padding: "10px 20px",
                borderRadius: "999px",
                background: "#FFFDF8",
                border: "1px solid #D5CEB8",
                fontSize: "20px",
                fontWeight: 600,
                color: "#183E32",
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
