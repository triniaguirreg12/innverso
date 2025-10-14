import api from '@/config/api';
import {
  GetStocksByTickersRequestVariables,
  GetStocksByTickersResponse,
  GetStocksInfoResponse
} from '@/lib/types/stocks';
import { transformBackendStocksResponse } from '@/utils/stock';

export const getStocksByTickers = async ({
  tickers,
  search
}: GetStocksByTickersRequestVariables): Promise<GetStocksByTickersResponse | undefined> => {
  const tickersParam = search && search.trim() ? search.trim().toUpperCase().split(',') : tickers.join(',');

  const params = {
    tickers: tickersParam
  };

  const response = await api.get<GetStocksInfoResponse>('/stocks-obtainer', params);

  if (response.ok && response.data) {
    return {
      data: transformBackendStocksResponse(response.data)
    };
  }

  throw new Error(response.problem || 'Failed to fetch stocks');
};
