module.exports = {
  printWidth: 110,
  bracketSpacing: true,
  bracketSameLine: false,
  singleQuote: true,
  trailingComma: 'none',
  arrowParens: 'avoid',
  semi: true,
  endOfLine: 'lf',

  importOrder: ['^#(.*)$', '^[./]', '^~(.*)'],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,

  plugins: ['@trivago/prettier-plugin-sort-imports', 'prettier-plugin-tailwindcss']
};
