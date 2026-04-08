import type { Config } from "tailwindcss";

/** Muted chromatic darks (blue-black + teal slate) — not flat grey. */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0a0e12",
        pitch: "#121a22",
        panel: "#1a242e",
        line: "#2c3b47",
        mist: "#8b939c",
        paper: "#e8e4dc",
        ember: "#5f8a82",
        gold: "#7d8c96",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(165deg, #0a0e12 0%, #0d141c 42%, #101a24 100%), radial-gradient(ellipse 90% 60% at 50% -15%, rgba(95,138,130,0.14), transparent 55%)",
      },
    },
  },
  plugins: [],
};

export default config;
