/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        'primary-gray': '#343434',
        'secondary-gray': '#7676801F',
        'main-background': '#F1F1F1',
        'menu-item-active': '#FFFFFF',
        'menu-item-inactive': '#FFFFFF80',
        'input-placeholder': '#3C3C4399',
        separator: '#C0C0C080',
        'pie-chart-color-1': '#646464',
        'pie-chart-color-2': '#414141',
        'pie-chart-color-3': '#343434',
        'pie-chart-color-4': '#7B7B7B',
        'pie-chart-color-5': '#E9E9E9',
        'pie-chart-color-6': '#D7D7D7',
        'warning-background': '#262626',
        primary: {
          50: '#EDEFF1',
          300: '#86949F'
        },
        secondary: {
          50: '#20282F',
          500: '#D4AF36'
        },
        yellow: {
          400: '#FDB022'
        },
        white: '#FAFAF5',
        black: '#1A1A1A'
      }
    }
  },
  plugins: []
};
