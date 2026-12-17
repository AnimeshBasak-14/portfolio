import type { Config } from "tailwindcss";

// Colours resolve to CSS variables so a section can switch between "road" (black)
// and "paper" (white) without any component knowing which one it sits on.
const config: Config = {
  content: ["./src/components/**/*.{ts,tsx}", "./src/app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--canvas)",
        raised: "var(--raised)",
        ink: "var(--ink)",
        soft: "var(--soft)",
        mute: "var(--mute)",
        line: "var(--line)",
        lane: "var(--lane)",
      },
      fontFamily: { sans: ["var(--font-overpass)", "system-ui", "sans-serif"] },
      fontSize: {
        display: ["clamp(3rem, 6.4vw, 5.5rem)", { lineHeight: "0.98", letterSpacing: "-0.035em" }],
        title: ["clamp(2rem, 3.6vw, 3.125rem)", { lineHeight: "1.06", letterSpacing: "-0.025em" }],
        heading: ["clamp(1.375rem, 2vw, 1.75rem)", { lineHeight: "1.2", letterSpacing: "-0.015em" }],
        lead: ["clamp(1.125rem, 1.5vw, 1.3125rem)", { lineHeight: "1.5" }],
      },
      maxWidth: { page: "76rem", measure: "42rem" },
      transitionTimingFunction: { out: "cubic-bezier(0.23, 1, 0.32, 1)" },
    },
  },
  plugins: [],
};
export default config;
