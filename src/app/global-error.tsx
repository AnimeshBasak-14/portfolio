"use client";

// Replaces the whole document, so it can't rely on the site's styles having loaded.
export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#000", color: "#fff", fontFamily: "system-ui, sans-serif" }}>
        <main style={{ maxWidth: "40rem", margin: "0 auto", padding: "20vh 1.5rem" }}>
          <h1>This page didn&apos;t load</h1>
          <p>Something broke on this side, not yours. Loading it again usually works.</p>
          <button type="button" onClick={reset} style={{ minHeight: 48, padding: "0 1.25rem", font: "inherit", fontWeight: 600 }}>
            Load it again
          </button>
        </main>
      </body>
    </html>
  );
}
