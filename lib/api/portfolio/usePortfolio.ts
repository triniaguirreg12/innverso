import { getPortfolio } from '@/lib/services/portfolio';
import { balanceActions } from '@/lib/store';
import { GetPortfolioResponse } from '@/lib/types/portfolio';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const usePortfolio = createQuery<GetPortfolioResponse, void, ApiErrorResponse<GetPortfolioResponse>>({
  queryKey: ['/portfolio'],
  fetcher: async () => {
    const data = await getPortfolio();
    
    if (!data) {
      throw new Error('Failed to fetch portfolio data');
    }

    const portfolioTotal = data.currentPortfolioValue ?? 0;
    const profit = data.historicalChange?.absoluteChange ?? 0;
    const profitPercentage = data.currentPercentageChange ?? 0;

    balanceActions.setPortfolioBalance({
      total: portfolioTotal,
      profit,
      profitPercentage
    });

    return data;
  },
  staleTime: 0,
  refetchOnMount: true
});
