/** @type {import('tailwindcss').Config} */
// DEJOIY Solutions tokens. CSS custom properties in styles/globals.css hold the same values.
module.exports = {
  content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#FFFDF5",
        "paper-2": "#F6F1E2",
        ink: "#172554",
        "ink-2": "#33406B",
        "ink-3": "#55608A",
        charcoal: "#111827",
        yellow: "#FFD23F",
        "yellow-soft": "#FFF1BF",
        mint: "#A7F3D0",
        "mint-soft": "#DDFBEE",
        sky: "#38BDF8",
        "sky-soft": "#D6F1FD",
        orange: "#F97316",
        purple: "#7C3AED",
        "purple-soft": "#ECE3FE",
      },
      fontFamily: {
        sans: ["Inter Variable", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque Variable", "Inter", "ui-sans-serif", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.25rem",
      },
    },
  },
  plugins: [],
};
