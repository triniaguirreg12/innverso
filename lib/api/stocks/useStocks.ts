import { FULL_ACTIONS } from '@/components/business/ActionDetails/constants';
import { GetStockRequestVariables, GetStockResponse } from '@/lib/types/stocks';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

const MOCK_STOCKS: GetStockResponse = {
  data: [...FULL_ACTIONS],
  pagination: {
    limit: 10,
    offset: 0,
    total: 5,
    previousOffset: null,
    nextOffset: null,
    totalPages: 1
  }
};

export const useStocks = createQuery<
  GetStockResponse | undefined,
  GetStockRequestVariables,
  ApiErrorResponse<GetStockResponse>
>({
  queryKey: ['/stocks'],
  fetcher: async () => MOCK_STOCKS
});
