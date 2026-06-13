import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Quercus brand palette — rooted in oak, nature, wisdom and subtle luxury.
        quercus: {
          black: "#0B0A09",
          charcoal: "#15120F",
          "charcoal-light": "#1F1B16",
          "charcoal-lighter": "#2A241D",
          brown: "#2E2418",
          "brown-light": "#4A3A28",
          gold: "#C9A227",
          "gold-light": "#E3C969",
          "gold-dark": "#9A7B1B",
          cream: "#EDE6D6",
          sand: "#C7BBA5",
          muted: "#8A8170",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: [
          "var(--font-cormorant)",
          "ui-serif",
          "Georgia",
          "Cambria",
          "serif",
        ],
      },
      boxShadow: {
        gold: "0 0 0 1px rgba(201, 162, 39, 0.15), 0 8px 30px -12px rgba(201, 162, 39, 0.25)",
        elevated: "0 20px 50px -20px rgba(0, 0, 0, 0.6)",
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, #E3C969 0%, #C9A227 45%, #9A7B1B 100%)",
        "charcoal-radial":
          "radial-gradient(120% 120% at 50% 0%, #1F1B16 0%, #15120F 45%, #0B0A09 100%)",
      },
      keyframes: {
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-in-up": "fade-in-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
