export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#6366f1",
        "primary-container": "#818cf8",
        "primary-fixed": "#e0e2ff",
        "primary-fixed-dim": "#a5b4fc",
        "on-primary": "#ffffff",
        "on-primary-container": "#e0e2ff",
        "tertiary": "#7c3aed",

        "secondary": "#6c6e7e",
        "secondary-container": "#d8dae6",
        "secondary-fixed": "#d8dae6",
        "secondary-fixed-dim": "#b8baca",
        "on-secondary": "#ffffff",
        "on-secondary-container": "#585a68",

        "surface": "#e8eaf0",
        "surface-dim": "#d4d6dc",
        "surface-variant": "#dcdee4",
        "on-surface": "#2e3040",
        "on-surface-variant": "#585a68",

        "background": "#e8eaf0",
        "inverse-surface": "#2e3040",
        "inverse-on-surface": "#e8eaf0",

        "error": "#dc2626",
        "error-container": "#fee2e2",
        "on-error": "#ffffff",
        "on-error-container": "#991b1b",

        "outline": "#8a8c9a",
        "outline-variant": "#d0d2dc",

        "surface-container": "#e2e4ea",
        "surface-container-low": "#e5e7ed",
        "surface-container-high": "#dcdee4",
        "surface-container-highest": "#d6d8de",
        "surface-container-lowest": "#f0f2f8",
      },

      borderRadius: {
        DEFAULT: "0.5rem",
        lg: "1rem",
        xl: "1.5rem",
        full: "9999px",
      },

      fontFamily: {
        headline: ["Plus Jakarta Sans", "sans-serif"],
        display: ["Plus Jakarta Sans", "sans-serif"],
        body: ["Plus Jakarta Sans", "sans-serif"],
        label: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
}