"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#08090F",
          color: "#F8FAFC",
          fontFamily: "Inter, system-ui, sans-serif",
          padding: "24px",
        }}
      >
        <div
          style={{
            maxWidth: "420px",
            textAlign: "center",
            backgroundColor: "#151827",
            border: "1px solid rgba(139,92,246,0.3)",
            borderRadius: "20px",
            padding: "36px",
          }}
        >
          <h1 style={{ fontSize: "24px", margin: "0 0 12px" }}>
            Application Error
          </h1>
          <p style={{ fontSize: "14px", color: "#A1A1AA", margin: "0 0 24px", lineHeight: 1.6 }}>
            A critical error occurred. Please retry or return to the homepage.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              background: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
              color: "#fff",
              border: 0,
              borderRadius: "9999px",
              padding: "10px 22px",
              fontSize: "13px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Reload Page
          </button>
        </div>
      </body>
    </html>
  );
}
