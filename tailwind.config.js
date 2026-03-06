/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Open Sans', 'system-ui', 'sans-serif'],
        heading: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          DEFAULT: '#c11d21',
          light: '#d42a2e',
          dark: '#a11a1d',
        },
      },
    },
  },
  plugins: [],
};
