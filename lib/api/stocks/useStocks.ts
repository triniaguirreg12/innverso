import AppleIcon from '@/assets/svg/equities/apple.svg';
import MicrosoftIcon from '@/assets/svg/equities/microsoft.svg';
import TeslaIcon from '@/assets/svg/equities/tesla.svg';
import { GetStockRequestVariables, GetStockResponse } from '@/lib/types/stocks';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

const MOCK_STOCKS: GetStockResponse = {
  data: [
    {
      id: '1',
      companyName: 'Apple Inc.',
      stockName: 'AAPL',
      activity: 'Tecnología',
      marketCap: 3.53,
      lastPrice: 238.15,
      intradayVariation: 0.6,
      icon: AppleIcon
    },
    {
      id: '2',
      companyName: 'Microsoft Corp.',
      stockName: 'MSFT',
      activity: 'Tecnología',
      marketCap: 3.78,
      lastPrice: 509.04,
      intradayVariation: -1.2,
      icon: MicrosoftIcon
    },
    {
      id: '3',
      companyName: 'Tesla Inc.',
      stockName: 'TSLA',
      activity: 'Consumo Cíclico',
      marketCap: 1.4,
      lastPrice: 421.62,
      intradayVariation: 2.8,
      icon: TeslaIcon
    }
  ],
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
