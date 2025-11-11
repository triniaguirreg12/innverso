import { PortfolioData } from '@/lib/types/market';

export function mapPortfolioToChartData(data: PortfolioData['data']) {
  return Array.isArray(data) && data.length > 0
    ? data.map(item => ({
        value: item.totalInvested
      }))
    : [{ value: 1 }]; // Default data to show empty chart
}

export function mapPortfolioToTotalValue(data: PortfolioData['data']) {
  return Array.isArray(data) && data.length > 0 ? data.reduce((acc, item) => acc + item.totalInvested, 0) : 0;
}
