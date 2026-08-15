import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#FAF7EE",
          subtle: "#F4EFEA",
          card: "#FFFFFF",
          dark: "#121212",
        },
        neo: {
          yellow: "#FFE600",
          green: "#25D366",
          emerald: "#128C7E",
          lilac: "#E9D5FF",
          coral: "#FF6B6B",
          cyan: "#00F0FF",
          pink: "#FF80BF",
          orange: "#FF9F1C",
          blue: "#38BDF8",
          purple: "#C084FC",
        },
      },
      boxShadow: {
        brutal: "4px 4px 0px 0px var(--shadow-color, #000000)",
        "brutal-sm": "2px 2px 0px 0px var(--shadow-color, #000000)",
        "brutal-lg": "6px 6px 0px 0px var(--shadow-color, #000000)",
        "brutal-xl": "8px 8px 0px 0px var(--shadow-color, #000000)",
        "brutal-press": "1px 1px 0px 0px var(--shadow-color, #000000)",
        "brutal-white": "4px 4px 0px 0px #FFFFFF",
      },
      borderWidth: {
        3: "3px",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      animation: {
        "marquee-slow": "marquee 25s linear infinite",
        "pulse-subtle": "pulseSubtle 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.75" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
