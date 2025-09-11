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
        'input-placeholder': '#3C3C4399'
      }
    }
  },
  plugins: []
};
