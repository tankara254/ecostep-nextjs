/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'eco-dark':     '#065F46',
        'eco-green':    '#10B981',
        'eco-green-l':  '#34D399',
        'eco-sage':     '#6EE7B7',
        'eco-cream':    '#F0FDF4',
        'eco-beige':    '#ECFDF5',
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
      },
      keyframes: {
        grow: {
          '0%': { transform: 'scale(0.95)', opacity: 0.7 },
          '100%': { transform: 'scale(1)', opacity: 1 },
        },
      },
      animation: {
        'grow-in': 'grow 0.9s ease-out forwards',
      },
    },
  },
  plugins: [],
}