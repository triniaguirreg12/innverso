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
        'pie-chart-color-2': '#DDBF5E',
        'pie-chart-color-3': '#F97066',
        'pie-chart-color-4': '#6CE9A6',
        'pie-chart-color-5': '#A4BCFD',
        'pie-chart-color-6': '#D7D7D7',
        'mine-shaft': '#262626',
        'country-placeholder': '#A0A0A0',
        link: '#247ED0',
        primary: {
          50: '#EDEFF1',
          100: '#C7CDD2',
          200: '#ACB5BD',
          300: '#86949F',
          400: '#6F7F8C',
          500: '#4B5F6F',
          600: '#445665',
          700: '#35434F',
          800: '#35434F',
          900: '#20282F'
        },
        secondary: {
          50: '#FBF7EB',
          100: '#F2E6C1',
          200: '#EBDAA3',
          300: '#E2C978',
          400: '#DDBF5E',
          500: '#D4AF36',
          600: '#C19F31',
          700: '#977C26',
          800: '#75601E',
          900: '#594A17'
        },
        tertiary: {
          50: '#E8E8E8',
          100: '#B8B8B8',
          200: '#969696',
          300: '#666666',
          400: '#484848',
          500: '#1A1A1A',
          600: '#181818',
          700: '#121212',
          800: '#0E0E0E',
          900: '#0E0E0E'
        },
        yellow: {
          400: '#FDB022'
        },
        white: '#FAFAF5',
        black: '#1A1A1A',
        yellow: {
          25: '#FFFCF5',
          50: '#FFFAEB',
          100: '#FEF0C7',
          200: '#FEDF89',
          300: '#FEC84B',
          400: '#FDB022',
          500: '#F79009',
          600: '#DC6803',
          700: '#B54708',
          800: '#93370D',
          900: '#7A2E0E',
          950: '#432A01'
        },
        green: {
          50: '#F0F9F2',
          500: '#65C17F',
          800: '#386A46'
        },
        red: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#EF4444',
          600: '#DC2626',
          700: '#B91C1C',
          800: '#991B1B',
          900: '#7F1D1D'
        },
        tag: {
          green: '#ECFDF3',
          red: '#FEF2F2'
        },
        'cod-gray': '#1C1C1C'
      }
    }
  },
  plugins: []
};
