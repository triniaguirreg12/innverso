export interface GraphYAxisConfig {
  yAxisOffset: number;
  maxValue: number;
}

export function calculateGraphYAxisConfig(
  minPrice: number,
  maxPrice: number,
  variationThreshold = 0.03
): GraphYAxisConfig {
  const range = maxPrice - minPrice;
  const avgPrice = (maxPrice + minPrice) / 2;
  const variationPercent = avgPrice > 0 ? range / avgPrice : 0;

  if (variationPercent < variationThreshold) {
    const targetRange = avgPrice * variationThreshold;
    const padding = (targetRange - range) / 2;
    return {
      yAxisOffset: minPrice - padding,
      maxValue: maxPrice + padding - (minPrice - padding)
    };
  }

  return {
    yAxisOffset: minPrice,
    maxValue: maxPrice - minPrice
  };
}
