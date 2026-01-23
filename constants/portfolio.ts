import { PortfolioTimePeriodType } from '@/lib/types/portfolio';

export const PORTFOLIO_TIME_PERIODS = [
  { id: '24H', label: '24H', type: PortfolioTimePeriodType.INTRADAY },
  { id: 'Daily', label: 'Daily', type: PortfolioTimePeriodType.DAILY }
];
