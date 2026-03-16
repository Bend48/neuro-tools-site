import Link from "next/link";

export default function NotFound() {
  return (
    <div
      style={{
        maxWidth: "var(--max-width)",
        margin: "0 auto",
        padding: "4rem 1.5rem",
        textAlign: "center",
      }}
    >
      <h1>Page not found</h1>
      <p style={{ color: "var(--color-text-secondary)", marginTop: "1rem" }}>
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-block",
          marginTop: "1.5rem",
          fontWeight: 600,
        }}
      >
        &larr; Back to homepage
      </Link>
    </div>
  );
}
