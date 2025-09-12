const CURRENCY_FORMATTER = new Intl.NumberFormat('en-US', {
  currency: 'USD',
  style: 'currency'
});

const PERCENTAGE_FORMATTER = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 2
});

export const formatPercentageValue = (value: number) => {
  return PERCENTAGE_FORMATTER.format(value / 100);
};

export const formatUsdValue = (value: number, digits: number = 2) => {
  if (digits !== 2) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).format(value);
  }

  return CURRENCY_FORMATTER.format(value);
};
