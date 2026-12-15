import type { Config } from "tailwindcss";

// Azafrán Pérsico brand tokens: saffron, deep red, warm earth and cream,
// with the menu's deep brown and gold from the printed carta.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", md: "2rem", xl: "3rem" }, screens: { "2xl": "1440px" } },
    extend: {
      colors: {
        // Saffron noir: the black badge and saffron lotus of the logo, the burgundy of the dining room, cream menu paper.
        noir: { DEFAULT: "#120E0C", soft: "#1C1613", line: "#3A2E27" },
        cream: { DEFAULT: "#F3E9DA", soft: "#FAF5EC", deep: "#E8DAC4" },
        saffron: { DEFAULT: "#D98B2E", deep: "#A8661C", light: "#EDBB72" },
        pomegranate: { DEFAULT: "#6B2B2B", deep: "#4E1E22" },
        plum: { DEFAULT: "#7A3046", deep: "#5A2234" },
        earth: { DEFAULT: "#3A2A21", deep: "#211915" },
        ink: { DEFAULT: "#231C18", soft: "#6A5B52" },
        gold: { DEFAULT: "#B8893F", line: "#C9A46A" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        farsi: ["var(--font-farsi)", "Tahoma", "sans-serif"],
      },
      fontSize: {
        // Hero headline: follows the screen width but never grows taller than the screen allows.
        hero: ["min(clamp(2.4rem, 1rem + 5.4vw, 7rem), 10.5svh)", { lineHeight: "0.95", letterSpacing: "-0.03em" }],
        "display-xl": ["clamp(2.4rem, 1rem + 7.4vw, 9rem)", { lineHeight: "0.92", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.75rem, 1.4rem + 5vw, 6.5rem)", { lineHeight: "0.96", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(2rem, 1.2rem + 2.8vw, 3.75rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
      },
      transitionTimingFunction: { soft: "cubic-bezier(0.22, 1, 0.36, 1)" },
      keyframes: {
        kenburns: { "0%": { transform: "scale(1.04)" }, "100%": { transform: "scale(1)" } },
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        shimmer: { "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } },
        drift: { "0%,100%": { transform: "translate3d(0,0,0) rotate(0deg)" }, "50%": { transform: "translate3d(0,-14px,0) rotate(6deg)" } },
      },
      animation: {
        kenburns: "kenburns 9s cubic-bezier(0.22, 1, 0.36, 1) forwards",
        marquee: "marquee 60s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        drift: "drift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
