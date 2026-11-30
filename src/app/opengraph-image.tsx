import { ImageResponse } from "next/og";

export const alt =
  "Eventra — Banquet Management System for Banquet Halls, Marquees & Event Venues";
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
          padding: "64px",
          background:
            "linear-gradient(135deg, #081347 0%, #0E1E66 60%, #162B82 100%)",
          color: "#FFFFFF",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "12px",
              background: "#FF6B00",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            E
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 700,
              color: "#FF8C38",
              letterSpacing: "0.02em",
            }}
          >
            EVENTRA • BANQUET MANAGEMENT SYSTEM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.12,
              maxWidth: "960px",
              color: "#FFFFFF",
            }}
          >
            Smart Bookings, Catering & Billing for Modern Banquets
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#CBD5E1",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Trusted by 40+ leading banquet halls, marquees & event venues
            nationwide.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#FF8C38",
          }}
        >
          <span>Multi-Hall Calendar • Per-Head Menus • Automated Invoicing</span>
          <span>40+ Active Venues</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
