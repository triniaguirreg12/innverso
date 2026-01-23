import { PortfolioSnapshot } from '@/lib/types/portfolio';

export function generateMockIntradayHistory(
  basePortfolioValue: number,
  hours: number = 24
): PortfolioSnapshot[] {
  const now = new Date();
  const snapshots: PortfolioSnapshot[] = [];

  for (let i = hours - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setHours(date.getHours() - i);
    date.setMinutes(0);
    date.setSeconds(0);
    date.setMilliseconds(0);

    const variation = (Math.random() - 0.5) * 0.02;
    const value = basePortfolioValue * (1 + variation);

    snapshots.push({
      date: date.toISOString(),
      stocksTotalValue: value * 0.6,
      realEstateTotalValue: value * 0.3,
      balance: value * 0.1,
      totalPortfolioValue: value
    });
  }

  return snapshots;
}

export function addMockIntradayDataToPortfolio<T extends { currentPortfolioValue: number; intradayHistory?: PortfolioSnapshot[]; intradayPercentageChange?: number }>(
  portfolioData: T | null | undefined
): T | null | undefined {
  if (!portfolioData) {
    return portfolioData;
  }

  if (portfolioData.intradayHistory && portfolioData.intradayHistory.length >= 2) {
    return portfolioData;
  }

  const mockIntradayHistory = generateMockIntradayHistory(portfolioData.currentPortfolioValue);

  const firstValue = mockIntradayHistory[0]?.totalPortfolioValue ?? portfolioData.currentPortfolioValue;
  const lastValue = mockIntradayHistory[mockIntradayHistory.length - 1]?.totalPortfolioValue ?? portfolioData.currentPortfolioValue;
  const intradayPercentageChange = firstValue > 0
    ? ((lastValue - firstValue) / firstValue) * 100
    : 0;

  return {
    ...portfolioData,
    intradayHistory: mockIntradayHistory,
    intradayPercentageChange
  };
}
