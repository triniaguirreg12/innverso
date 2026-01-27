import { PortfolioTimePeriodType } from '@/lib/types/portfolio';

export const PORTFOLIO_TIME_PERIODS = [
  { id: 'Daily', translationKey: 'timePeriodDaily', type: PortfolioTimePeriodType.DAILY },
  { id: '24H', translationKey: 'timePeriod24H', type: PortfolioTimePeriodType.INTRADAY }
];
