/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        moonstone: "#0fa3b1",
        uranian: "#b5e2fa",
        powder: "#f9f7f3",
        vanilla: "#eddea4",
        tangerine: "#f7a072"
      }
    }
  },
  plugins: []
}; 