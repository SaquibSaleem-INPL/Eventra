import { ImageResponse } from "next/og";

export const size = {
  width: 48,
  height: 48,
};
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
          background: "#081347",
          borderRadius: "12px",
          border: "2px solid #FF6B00",
          color: "#FFFFFF",
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: "-0.04em",
        }}
      >
        E
      </div>
    ),
    { ...size }
  );
}
