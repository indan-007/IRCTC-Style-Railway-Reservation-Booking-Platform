/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './frontend/**/*.{html,js}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#007bff',
        'brand-navy': '#0056b3',
        'brand-light': '#f8f9fa',
        'brand-dark': '#343a40',
      },
      fontFamily: {
        sans: ['"Roboto"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
