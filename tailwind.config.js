/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F9F7',
        border: '#DCE5E0',
        forest: {
          DEFAULT: '#165B49',
          dark: '#0e3e32',
          light: '#1f7a63',
        },
        sage: {
          mint: '#E3F1EC',
          border: '#C2E0D4',
        },
        amber: {
          warning: '#D97706',
          bg: '#FEF3C7',
        },
        terracotta: {
          alert: '#DC2626',
          bg: '#FEE2E2',
        },
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
