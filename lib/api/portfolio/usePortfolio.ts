import { getPortfolio } from '@/lib/services/portfolio';
import { balanceActions } from '@/lib/store';
import { GetPortfolioResponse } from '@/lib/types/portfolio';
import { addMockIntradayDataToPortfolio } from '@/utils/portfolioMockData';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const usePortfolio = createQuery<GetPortfolioResponse, void, ApiErrorResponse<GetPortfolioResponse>>({
  queryKey: ['/portfolio'],
  fetcher: async () => {
    const data = await getPortfolio();
    
    if (!data) {
      throw new Error('Failed to fetch portfolio data');
    }

    const dataWithMockIntraday = addMockIntradayDataToPortfolio(data) ?? data;

    const portfolioTotal = dataWithMockIntraday.currentPortfolioValue ?? 0;
    const profit = dataWithMockIntraday.historicalChange?.absoluteChange ?? 0;
    const profitPercentage = dataWithMockIntraday.currentPercentageChange ?? 0;

    balanceActions.setPortfolioBalance({
      total: portfolioTotal,
      profit,
      profitPercentage
    });

    return dataWithMockIntraday;
  },
  staleTime: 0,
  refetchOnMount: true
});
