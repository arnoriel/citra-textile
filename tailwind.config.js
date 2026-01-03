/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'citra-gold': '#D4AF37', // Warna Emas Premium
        'citra-dark': '#0F172A', // Navy/Hitam Pekat
        'citra-light': '#F8FAFC',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'], // Font judul berkelas
        sans: ['"Lato"', 'sans-serif'], // Font isi yang bersih
      }
    },
  },
  plugins: [],
}