/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0dccf2',
        'background-light': '#f5f8f8',
        'background-dark': '#101f22',
        'surface-dark': '#1a2c30',
        'card-dark': '#16262a',
        'input-dark': '#1d2e32',
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif']
      },
      borderRadius: {
        'DEFAULT': '0.25rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        'full': '9999px'
      }
    },
  },
  plugins: [],
}