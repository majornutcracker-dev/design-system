"use client";

import { useState } from "react";
import {
  Button,
  ThemeProvider,
  VERSION,
  CORE_VERSION,
} from "@majornutcracker/design-system-react";
import type { ThemeMode } from "@majornutcracker/design-system-core";

export default function HomePage() {
  const [mode, setMode] = useState<ThemeMode>("light");

  return (
    <ThemeProvider mode={mode}>
      <main
        style={{
          minHeight: "100vh",
          padding: "2rem",
          background: "var(--ds-color-background)",
          color: "var(--ds-color-onBackground)",
          fontFamily: "var(--ds-typography-fontFamily-sans)",
        }}
      >
        <header style={{ marginBottom: "2rem" }}>
          <h1 style={{ margin: "0 0 0.5rem", fontSize: "1.75rem" }}>
            Design System React
          </h1>
          <p style={{ margin: 0, color: "var(--ds-color-onSurfaceVariant)" }}>
            Example app for @majornutcracker/design-system-react
          </p>
          <p
            style={{
              margin: "0.5rem 0 0",
              color: "var(--ds-color-onSurfaceVariant)",
              fontSize: "0.875rem",
            }}
          >
            react {VERSION} · core {CORE_VERSION}
          </p>
        </header>

        <section
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "2rem",
          }}
        >
          <Button
            variant="secondary"
            onClick={() =>
              setMode((current) => (current === "light" ? "dark" : "light"))
            }
          >
            Toggle {mode === "light" ? "dark" : "light"} mode
          </Button>
        </section>

        <section
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <h2 style={{ margin: 0, fontSize: "1.125rem" }}>Button variants</h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="primary" disabled>
              Disabled
            </Button>
          </div>
        </section>

        <section
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            marginTop: "2rem",
          }}
        >
          <h2 style={{ margin: 0, fontSize: "1.125rem" }}>Button sizes</h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "0.75rem",
            }}
          >
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>
      </main>
    </ThemeProvider>
  );
}
