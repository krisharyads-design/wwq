import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        obsidian: "#050508",
        graphite: "#111118",
        pearl: "#f6f2e8",
        platinum: "#d8dde6",
        champagne: "#d6b36a",
        aurora: "#74f0d2",
        volt: "#b8ff54",
        infrared: "#ff425d"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Didot", "Bodoni 72", "Cormorant Garamond", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 0 80px rgba(214, 179, 106, 0.24)",
        glass: "inset 0 1px rgba(255,255,255,.18), 0 28px 80px rgba(0,0,0,.35)"
      },
      backgroundImage: {
        "luxury-conic": "conic-gradient(from 180deg at 50% 50%, #d6b36a, #74f0d2, #9d7cff, #ff425d, #d6b36a)"
      }
    }
  },
  plugins: []
};

export default config;
