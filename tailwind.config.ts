import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:      "#080c14",
        surface: "#0e1320",
        s2:      "#161d2e",
      },
      fontFamily: {
        syne:  ["var(--font-syne)", "sans-serif"],
        mono:  ["var(--font-dm-mono)", "monospace"],
        serif: ["var(--font-instrument-serif)", "serif"],
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(-1.5deg)" },
          "50%":      { transform: "translateY(-14px) rotate(-1.5deg)" },
        },
        floatTag: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-7px)" },
        },
        pingSlow: {
          "0%":    { boxShadow: "0 0 0 0 rgba(96,165,250,0.5)" },
          "70%":   { boxShadow: "0 0 0 10px rgba(96,165,250,0)" },
          "100%":  { boxShadow: "0 0 0 0 rgba(96,165,250,0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0" },
        },
        spinSlow: {
          from: { transform: "rotate(0deg)" },
          to:   { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up":   "fadeUp 0.7s ease both",
        "float":     "float 4s ease-in-out infinite",
        "float-tag": "floatTag 3s ease-in-out infinite",
        "ping-slow": "pingSlow 2s ease infinite",
        "blink":     "blink 1s step-end infinite",
        "spin-slow": "spinSlow 20s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
