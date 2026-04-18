/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0D9488", // Teal
        dark: "#111827",    // Dark headers
        surface: "#FDFCF7", // Off-white background
      }
    },
  },
  plugins: [],
}