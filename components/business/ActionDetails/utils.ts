export const getPercentageAndDifferencePerValue = (
  initialValue: number,
  finalValue: number
): { percentage: number; difference: number } => {
  const percentage = ((finalValue - initialValue) / initialValue) * 100;
  const difference = finalValue - initialValue;
  return { percentage, difference };
};
