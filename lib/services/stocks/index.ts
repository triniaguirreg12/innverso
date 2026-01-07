import api from '@/config/api';
import { handleServerResponse } from '@/lib/api/handleServerResponse';
import { GetStocksInfoByPeriodResponse } from '@/lib/types/actions';
import {
  GetAvailableStocksResponse,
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
  const data = handleServerResponse(response);

  return {
    data: transformBackendStocksResponse(data)
  };
};

export const getStockByPeriodGraph = async ({
  conId,
  periodType
}: GetStockByPeriodGraphRequestVariables): Promise<GetStocksInfoByPeriodResponse> => {
  const response = await api.get<GetStocksInfoByPeriodResponse>(
    `/stocks-obtainer/${conId}/periods/${periodType}`
  );

  return handleServerResponse(response);
};

export const buyStocks = async ({ contractId, quantity, price, side }: StocksRequestVariables) =>
  await api.post<StocksResponse>('/stocks', {
    contractId,
    quantity,
    price,
    side
  });

export const getAvailableStocksByContractId = async (contractId: string): Promise<GetAvailableStocksResponse> => {
  const response = await api.get<GetAvailableStocksResponse>(`/stocks/available/${contractId}`);
  return handleServerResponse(response);
};
