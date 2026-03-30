/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'thiago-orange': '#D35400', 
        'thiago-bleu': '#0f07fc', 
        'thiago-bg': '#FDF2E9',
        'thiago-dark': '#6E2C00',
        'thiago-white': '#ffffff',



      },
    },
  },
  plugins: [],
}