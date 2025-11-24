/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        heading: ['"Space Grotesk"', 'sans-serif'],
        display: ['"Manrope"', 'sans-serif'],
      },
      colors: {
        cred: {
          bg: '#0f0f0f',
          card: '#151517',
          text: '#fcfcfc',
          subtext: '#8a8a8a',
          gold: '#e2b688',
          mint: '#a9f0d1',
          lavender: '#bcb3f2'
        }
      },
      animation: {
        'spin-slow': 'spin 20s linear infinite',
      },
    },
  },
  plugins: [],
}