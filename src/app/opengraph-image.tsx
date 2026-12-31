import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Rahul Kumar Sharma — Software Developer";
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
          padding: "72px",
          backgroundColor: "#08090F",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(139,92,246,0.28), transparent 45%), radial-gradient(circle at 20% 80%, rgba(59,130,246,0.24), transparent 45%)",
          color: "#F8FAFC",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundImage: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
            }}
          />
          <span style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "0.08em" }}>
            RAHUL.
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "22px",
              color: "#8B5CF6",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 600,
            }}
          >
            Software Developer
          </div>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Rahul Kumar Sharma
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#A1A1AA",
              maxWidth: "820px",
              lineHeight: 1.4,
            }}
          >
            Building Digital Experiences Through Code & Creativity.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(139,92,246,0.25)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A1A1AA",
          }}
        >
          <span>Portfolio & Projects</span>
          <span style={{ color: "#3B82F6" }}>Next.js · TypeScript · PostgreSQL</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
