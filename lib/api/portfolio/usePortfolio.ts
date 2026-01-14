import { getPortfolio } from '@/lib/services/portfolio';
import { balanceActions } from '@/lib/store';
import { GetPortfolioResponse } from '@/lib/types/portfolio';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const usePortfolio = createQuery<GetPortfolioResponse, void, ApiErrorResponse<GetPortfolioResponse>>({
  queryKey: ['/portfolio'],
  fetcher: async () => {
    const data = await getPortfolio();

    const stocksTotal = data?.stocks?.totalValue ?? 0;
    const realEstateTotal = data?.realEstate?.totalValue ?? 0;
    const portfolioTotal = stocksTotal + realEstateTotal;

    const profit = data?.historicalChange?.absoluteChange ?? 0;
    const profitPercentage = data?.historicalChange?.percentageChange ?? 0;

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
