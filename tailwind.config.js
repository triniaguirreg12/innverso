/** @type {import('tailwindcss').Config} */
module.exports = {
  // Muy importante: que incluya /app y /components (Expo Router)
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        'primary-gray': '#343434'
      }
    }
  },
  plugins: []
};
