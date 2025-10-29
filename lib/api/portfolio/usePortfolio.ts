import { getPortfolio } from '@/lib/services/portfolio';
import { GetPortfolioResponse } from '@/lib/types/portfolio';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const usePortfolio = createQuery<GetPortfolioResponse, void, ApiErrorResponse<GetPortfolioResponse>>({
  queryKey: ['/portfolio'],
  fetcher: () => getPortfolio(),
  staleTime: 0, // Always consider data stale - force refetch
  refetchOnMount: true
});
