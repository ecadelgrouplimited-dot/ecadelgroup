import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Names describe the dark theme. Values swap in app/globals.css.
        obsidian: "rgb(var(--c-page) / <alpha-value>)",     // page background
        graphite: "rgb(var(--c-surface) / <alpha-value>)",  // alternate section
        carbon: "rgb(var(--c-raised) / <alpha-value>)",     // cards and inputs
        navy: "rgb(var(--c-raised) / <alpha-value>)",
        emerald: {
          deep: "rgb(var(--c-gold) / <alpha-value>)",       // accent
          glow: "rgb(var(--c-gold-2) / <alpha-value>)",     // accent, stronger
        },
        platinum: "rgb(var(--c-text-2) / <alpha-value>)",   // secondary text
        softwhite: "rgb(var(--c-text) / <alpha-value>)",    // main text
        cream: "rgb(var(--c-text) / <alpha-value>)",
        muted: "rgb(var(--c-text-2) / <alpha-value>)",
        // Lines and tints: white on dark, near-black on light.
        white: "rgb(var(--c-line) / <alpha-value>)",
        // Fixed in both themes, for use over photographs.
        snow: "#FFFFFF",
        ink: "#0A211D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        serif: ["var(--font-jakarta)", "system-ui", "sans-serif"], // quotes
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(rgb(var(--c-gold) / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(var(--c-gold) / 0.04) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(ellipse at center, rgb(var(--c-gold) / 0.10) 0%, transparent 70%)",
      },
      backgroundSize: {
        grid: "60px 60px",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "grid-flow": "grid-flow 20s linear infinite",
        "fade-in-up": "fade-in-up 0.8s ease forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "grid-flow": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "60px 60px" },
        },
        "fade-in-up": {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      boxShadow: {
        glow: "0 0 40px rgb(var(--c-gold) / 0.25)",
        "glow-sm": "0 0 20px rgb(var(--c-gold) / 0.15)",
        "glow-lg": "0 0 80px rgb(var(--c-gold) / 0.30)",
      },
    },
  },
  plugins: [],
};

export default config;
