import { handleServerResponse } from '@/lib/api/handleServerResponse';
import { getStockByPeriodGraph, getStocksByTickers } from '@/lib/services/stocks';
import { GetStocksInfoByPeriodResponse } from '@/lib/types/actions';
import {
  GetStockByPeriodGraphRequestVariables,
  GetStocksByTickersRequestVariables,
  GetStocksByTickersResponse
} from '@/lib/types/stocks';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const useStocks = createQuery<
  GetStocksByTickersResponse | undefined,
  GetStocksByTickersRequestVariables,
  ApiErrorResponse<GetStocksByTickersResponse>
>({
  queryKey: ['/stocks-obtainer'],
  fetcher: variables => getStocksByTickers(variables)
});

export const useStockByPeriodGraph = createQuery<
  GetStocksInfoByPeriodResponse,
  GetStockByPeriodGraphRequestVariables,
  ApiErrorResponse<GetStocksInfoByPeriodResponse>
>({
  queryKey: ['/stocks-obtainer/:conId/periods/:period_type'],
  fetcher: variables => getStockByPeriodGraph(variables)
});
