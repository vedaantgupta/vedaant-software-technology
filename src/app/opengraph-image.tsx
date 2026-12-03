import { ImageResponse } from "next/og";

export const alt = "Vedaant Software Technology — Technology That Moves Your Business Forward";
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
          backgroundColor: "#070D1A",
          padding: "64px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "#2563EB",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            V
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "22px", fontWeight: 700, letterSpacing: "0.04em" }}>
              VEDAANT SOFTWARE TECHNOLOGY
            </span>
            <span style={{ fontSize: "14px", color: "#7DD3FC", letterSpacing: "0.14em" }}>
              SOFTWARE DEVELOPMENT & DIGITAL SOLUTIONS
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "920px" }}>
          <div style={{ fontSize: "52px", fontWeight: 700, lineHeight: 1.15 }}>
            Technology That Moves Your Business Forward.
          </div>
          <div style={{ marginTop: "20px", fontSize: "24px", color: "#CBD5E1", lineHeight: 1.4 }}>
            Custom Software • Websites • Scalable Web Applications • Home of Baniya Book
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94A3B8",
          }}
        >
          <span>India • Founder-Led Software Brand</span>
          <span style={{ color: "#38BDF8" }}>baniyabuk.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
