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
        "pure-white": "var(--color-pure-white)",
        "off-white": "var(--color-off-white)",
        "near-black": "var(--color-near-black)",
        "pagani-red": "var(--color-pagani-red)",
        "pagani-red-bright": "var(--color-pagani-red-bright)",
        "mid-gray": "var(--color-mid-gray)",
        "light-gray": "var(--color-light-gray)",
        "border-gray": "var(--color-border-gray)",
      },
      fontFamily: {
        orbitron: ["var(--font-orbitron)", "monospace"],
        rajdhani: ["var(--font-rajdhani)", "sans-serif"],
      },
      transitionTimingFunction: {
        "pagani-ease": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
