import i18n from '@/lib/i18n';

const getLocale = () => {
  const lang = i18n.language;
  return lang === 'es' ? 'es-ES' : 'en-US';
};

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

export const formatUsdValue = (value: number, digits: number = 2, shouldShowSymbol: boolean = true) => {
  if (digits !== 2) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    }).format(value);
  }

  return shouldShowSymbol ? CURRENCY_FORMATTER.format(value) : value.toFixed(digits);
};

export const formatDayMonthYear = (date: Date) => {
  return date.toLocaleDateString(getLocale(), {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
};

export const formatHourMinuteSecond = (date: Date) => {
  return date.toLocaleTimeString(getLocale(), {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
};
