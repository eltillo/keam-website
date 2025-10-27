/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        keam: {
          primary: '#e2492f',
          secondary: '#636569',
          light: '#f1f1f1',
        },
      },
      fontFamily: {
        florisha: ['Florisha', 'serif'],
        grotesque: ['Bricolage Grotesque', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
