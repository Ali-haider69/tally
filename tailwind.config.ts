import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#fcfbf8",
        surface: "#ffffff",
        ink: "#16241d",
        "ink-soft": "#586b62",
        line: "#e4e0d4",
        brand: "#0f6e56",
        "brand-soft": "#e1f5ee",
        accent: "#d85a30",
        gold: "#ba7517",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "ui-monospace", "monospace"],
      },
      fontWeight: {
        "400": "400",
        "500": "500",
        "600": "600",
        "700": "700",
      },
      borderRadius: {
        sm: "11px",
        md: "13px",
        lg: "16px",
        xl: "18px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22, 36, 29, 0.04), 0 8px 24px rgba(22, 36, 29, 0.06)",
        "soft-lg": "0 2px 4px rgba(22, 36, 29, 0.05), 0 16px 40px rgba(22, 36, 29, 0.08)",
      },
      maxWidth: {
        content: "1120px",
      },
    },
  },
  plugins: [],
};

export default config;
