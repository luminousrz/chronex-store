/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily:{
         vazirmatn: ["Vazirmatn", "sans-serif"],
         cormorant: ["Cormorant Garamond", "serif"],
         archivobold: ["Archivo Black", "sans-serif"],
         archivo: ["Archivo", "sans-serif"],
      }
    },
  },
  plugins: [],
}