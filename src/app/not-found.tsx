import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#F7F4EC",
        color: "#22211F",
      }}
    >
      <div>
        <h1
          style={{
            fontFamily: "var(--font-display), sans-serif",
            fontSize: "clamp(80px, 18vw, 180px)",
            lineHeight: 0.85,
            letterSpacing: "-0.06em",
            margin: 0,
            color: "#2949DB",
          }}
        >
          404.
        </h1>
        <p
          style={{
            fontFamily: "var(--font-serif), Georgia, serif",
            fontStyle: "italic",
            fontSize: "28px",
            margin: "18px 0 14px",
          }}
        >
          Well, that&apos;s not where I left it.
        </p>
        <Link
          href="/"
          style={{
            fontFamily: "var(--font-mono), monospace",
            fontSize: "14px",
            fontWeight: 600,
            textUnderlineOffset: "5px",
          }}
        >
          ← Back to my desk
        </Link>
      </div>
    </main>
  );
}
