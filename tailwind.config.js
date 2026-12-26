/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blush: "#F8DDE5",
        cream: "#FFF9F2",
        lavender: "#E9E2F8",
        rose: "#E9A1B3",
      },
      fontFamily: {
        handwritten: ["Caveat", "cursive"],
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};