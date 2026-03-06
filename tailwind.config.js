/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        cafe: {
          900: '#18181b',
          800: '#27272a',
          700: '#3f3f46',
          accent: '#d97706',
          accentHover: '#b45309',
          light: '#f4f4f5',
          muted: '#a1a1aa',
        }
      }
    },
  },
  plugins: [],
}