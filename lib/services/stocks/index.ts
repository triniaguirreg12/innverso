import api from '@/config/api';
import { GetStocksInfoByPeriodResponse, HistoricalData } from '@/lib/types/actions';
import {
  GetStockByPeriodGraphRequestVariables,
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

export const getStockByPeriodGraph = async ({
  conId,
  periodType
}: GetStockByPeriodGraphRequestVariables): Promise<GetStocksInfoByPeriodResponse> => {
  const response = await api.get<GetStocksInfoByPeriodResponse>(
    `/stocks-obtainer/${conId}/periods/${periodType}`
  );

  if (response.ok && response.data) {
    return response.data;
  }
  throw new Error(response.problem || 'Failed to fetch stock by period graph');
};
