import api from '@/config/api';
import { HEADERS } from '@/constants/api';
import { authActions } from '@/lib/store/authStore';
import { GetStocksInfoByPeriodResponse, HistoricalData } from '@/lib/types/actions';
import {
  GetStockByPeriodGraphRequestVariables,
  GetStocksByTickersRequestVariables,
  GetStocksByTickersResponse,
  GetStocksInfoResponse,
  StocksRequestVariables,
  StocksResponse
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

export const buyStocks = async ({ contractId, quantity, price, side }: StocksRequestVariables) => {
  const accessToken = authActions.getAccessToken();
  if (!accessToken) {
    throw new Error('No access token available');
  }

  const response = await api.post<StocksResponse>(
    '/stocks',
    {
      contractId,
      quantity,
      price,
      side
    },
    {
      headers: {
        [HEADERS.AUTHORIZATION]: `Bearer ${accessToken}`
      }
    }
  );

  if (response.ok && response.data) {
    return response;
  }

  throw new Error(response.problem || 'Failed to buy stocks');
};
