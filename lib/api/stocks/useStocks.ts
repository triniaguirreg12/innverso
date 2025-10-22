import { FULL_ACTIONS } from '@/components/business/ActionDetails/constants';
import { getStockByPeriodGraph, getStocksByTickers } from '@/lib/services/stocks';
import { GetStocksInfoByPeriodResponse } from '@/lib/types/actions';
import {
  GetStockByPeriodGraphRequestVariables,
  GetStockResponse,
  GetStocksByTickersRequestVariables,
  GetStocksByTickersResponse
} from '@/lib/types/stocks';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

import { handleServerResponse } from '../handleServerResponse';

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
