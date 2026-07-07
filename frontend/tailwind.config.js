/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          maroon: "#8B0000",
          gold: "#D4AF37",
          cream: "#FFF8E7",
          dark: "#111111",
          black: "#050505",
          gray: "#1C1C1C",
          lightGray: "#2A2A2A",
        }
      },
      fontFamily: {
        playfair: ["'Playfair Display'", "serif"],
        poppins: ["'Poppins'", "sans-serif"],
      },
      backdropBlur: {
        xs: "2px",
      }
    },
  },
  plugins: [],
}
