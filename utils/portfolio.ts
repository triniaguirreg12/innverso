import { PortfolioSnapshot, PortfolioTimePeriodType } from '@/lib/types/portfolio';

export function filterHistoryByPeriod(
  history: PortfolioSnapshot[],
  intradayHistory: PortfolioSnapshot[],
  period: PortfolioTimePeriodType
): PortfolioSnapshot[] {
  if (period === PortfolioTimePeriodType.INTRADAY) {
    if (intradayHistory.length >= 2) {
      return intradayHistory;
    }
    return history;
  }
  return history;
}
