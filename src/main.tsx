import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/tokens.css";
import { NAV } from "./app/nav";

function Logo({ size = 160 }: { size?: number }) {
  // Official MITRA logo, swapped by theme. Do not redesign.
  return (
    <picture>
      <source srcSet="/logo-dark.png" media="(prefers-color-scheme: dark)" />
      <img src="/logo-light.png" alt="MITRA" width={size} height={size} style={{ borderRadius: "var(--r-md)" }} />
    </picture>
  );
}

function App() {
  return (
    <main style={{ padding: "var(--s-5)", maxWidth: 480, margin: "0 auto", textAlign: "center" }}>
      <Logo />
      <p style={{ color: "var(--text-dim)" }}>App shell coming in the next phase.</p>
      <ul style={{ listStyle: "none", padding: 0, display: "flex", flexWrap: "wrap", gap: "var(--s-2)", justifyContent: "center" }}>
        {NAV.map((n) => (
          <li key={n.id} style={{ padding: "var(--s-2) var(--s-4)", border: "1px solid var(--line)", borderRadius: "var(--r-pill)" }}>{n.label}</li>
        ))}
      </ul>
    </main>
  );
}
createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
