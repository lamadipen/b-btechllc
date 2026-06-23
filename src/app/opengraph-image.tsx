import { ImageResponse } from "next/og";
export const alt =
  "B&BTech LLC — Talent that delivers. Technology that scales.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#0B1F3A",
        color: "white",
        padding: "72px",
        flexDirection: "column",
        justifyContent: "space-between",
        fontFamily: "Arial",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "22px" }}>
        <div
          style={{
            display: "flex",
            width: "92px",
            height: "92px",
            borderRadius: "24px",
            background: "#2563EB",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 800,
            fontSize: "44px",
          }}
        >
          BB
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "8px",
            fontSize: "36px",
            fontWeight: 700,
          }}
        >
          B&amp;BTech
          <span style={{ color: "#5EEAD4", fontSize: "20px" }}>LLC</span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "72px",
            lineHeight: 1.05,
            fontWeight: 800,
            letterSpacing: "-3px",
            maxWidth: "1000px",
          }}
        >
          Talent that delivers.
          <br />
          <span style={{ color: "#60A5FA" }}>Technology that scales.</span>
        </div>
      </div>
      <div style={{ fontSize: "20px", color: "#CBD5E1" }}>
        Technology staffing · Software development · Product delivery
      </div>
    </div>,
    size,
  );
}
