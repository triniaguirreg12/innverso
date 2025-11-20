import { getPortfolio } from '@/lib/services/portfolio';
import { balanceActions } from '@/lib/store';
import { GetPortfolioResponse } from '@/lib/types/portfolio';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const usePortfolio = createQuery<GetPortfolioResponse, void, ApiErrorResponse<GetPortfolioResponse>>({
  queryKey: ['/portfolio'],
  fetcher: async () => {
    const data = await getPortfolio();
    
    // Calculate total portfolio value from stocks and real estate
    const stocksTotal = data?.stocks?.totalValue ?? 0;
    const realEstateTotal = data?.realEstate?.totalValue ?? 0;
    const portfolioTotal = stocksTotal + realEstateTotal;
    
    // Calculate total invested and profit
    const stocksInvested = data?.stocks?.totalInvested ?? 0;
    const realEstateInvested = data?.realEstate?.totalInvested ?? 0;
    const totalInvested = stocksInvested + realEstateInvested;
    const profit = portfolioTotal - totalInvested;
    const profitPercentage = totalInvested > 0 ? (profit / totalInvested) * 100 : 0;
    
    // Update portfolio balance in store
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
