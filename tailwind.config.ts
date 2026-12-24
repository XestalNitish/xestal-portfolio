import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cobalt: {
          deep: "#0B1120",
          mid: "#111A33",
          glass: "rgba(19, 28, 54, 0.55)",
        },
        cyanGlow: "#06B6D4",
        emeraldSig: "#10B981",
        crimsonEdge: "#F43F5E",
      },
      fontFamily: {
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        sans: ["var(--font-sans)", "Inter", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      boxShadow: {
        spatial: "0 18px 60px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
        cyanHalo: "0 0 40px rgba(6, 182, 212, 0.25)",
        emeraldHalo: "0 0 36px rgba(16, 185, 129, 0.22)",
      },
    },
  },
  plugins: [],
};

export default config;
