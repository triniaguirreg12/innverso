const CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  style: 'currency'
});

export const formatUsdValue = (value: number) => {
  return CURRENCY_FORMATTER.format(value);
};
