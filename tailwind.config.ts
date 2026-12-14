import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tedxRed: "var(--tedx-red)",
        bgDark: "var(--bg-dark)",
        bgLight: "var(--bg-light)",
        redShade1: "var(--red-shade-1)",
        redShade2: "var(--red-shade-2)",
        redShade3: "var(--red-shade-3)",
        redShade4: "var(--red-shade-4)",
        redShade5: "var(--red-shade-5)",
        redShade6: "var(--red-shade-6)",
        veritasGreen: "var(--veritas-green)",
        veritasGreenDeep: "var(--veritas-green-deep)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      animation: {
        wave: "waveSlow 24s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
