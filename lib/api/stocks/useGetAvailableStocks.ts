import { getAvailableStocksByContractId } from '@/lib/services/stocks';
import { GetAvailableStocksRequestVariables, GetAvailableStocksResponse } from '@/lib/types/stocks';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const useGetAvailableStocks = createQuery<
  GetAvailableStocksResponse,
  GetAvailableStocksRequestVariables,
  ApiErrorResponse<GetAvailableStocksResponse>
>({
  queryKey: ['/stocks/available'],
  fetcher: variables => getAvailableStocksByContractId(variables.contractId)
});

