/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          500: '#e67e22',
          600: '#d35400',
          800: '#2c3e50',
          900: '#1a252f',
        },
      },
    },
  },
  plugins: [],
}