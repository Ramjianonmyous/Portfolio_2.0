/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
        geist: ['Geist', 'sans-serif'],
      },
      colors: {
        accent: '#c6f91f',
        dark: {
          900: '#05080A',
          800: '#080B0E',
          700: '#0B0F13',
        }
      }
    }
  },
  plugins: []
}
