import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

const config: Config = {
  content: ["./src/**/*.{astro,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#ffffff",
        cream: "#f6f3ea",
        sand: "#ece4d2",
        dusk: "#dec9a6",
        ink: "#1a1a1a",
        deep: "#1a3a5c",
        mist: "#7db8d8",
        wood: "#c8a882",
        cinnabar: "#c0392b",
      },
      fontFamily: {
        display: ["var(--font-display-en)", "var(--font-display-tc)", "serif"],
        serif: ["var(--font-display-tc)", "var(--font-display-en)", "serif"],
        sans: ["var(--font-body-tc)", "system-ui", "sans-serif"],
      },
      keyframes: {
        rise: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "draw-line": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
      },
      animation: {
        rise: "rise 1.2s cubic-bezier(0.2,0.6,0.2,1) both",
        "draw-line": "draw-line 1.4s cubic-bezier(0.2,0.6,0.2,1) both",
      },
    },
  },
  plugins: [animate],
};

export default config;
