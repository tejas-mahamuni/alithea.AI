/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1a6aff",
        "background-light": "#f5f6f8",
        "background-dark": "#0f1623",
      },
      fontFamily: {
        display: ["Inter", "sans-serif"]
      },
      borderRadius: {
        DEFAULT: "1.25rem",
        lg: "1.5rem",
        xl: "2.5rem",
        "2xl": "2.5rem",
        full: "9999px"
      },
    },
  },
  plugins: [],
}
