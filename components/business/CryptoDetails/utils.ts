export function getPercentageAndDifferencePerValue(openPrice: number, closePrice: number) {
  const difference = closePrice - openPrice;
  const percentage = openPrice !== 0 ? (difference / openPrice) * 100 : 0;

  return {
    percentage: Number(percentage.toFixed(2)),
    difference: Number(difference.toFixed(2))
  };
}
