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
          DEFAULT: '#CC1C1C',
          dark: '#9B0000',
          light: '#FF3333',
        },
        gold: {
          DEFAULT: '#FFD700',
          dark: '#C8A200',
          light: '#FFF176',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        cinzel: ['Cinzel Decorative', 'serif'],
        dancing: ['Dancing Script', 'cursive'],
      }
    },
  },
  plugins: [],
}