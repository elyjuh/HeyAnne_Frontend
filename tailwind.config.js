/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1D372B",
          hover: "#2D4C3E",
          disabled: "rgba(29, 55, 43, 0.4)",
        }
      },
      fontFamily: {
        sf: ["'SF Pro Display'", "'SF Pro Text'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
      }
    },
  },
  plugins: [],
}
