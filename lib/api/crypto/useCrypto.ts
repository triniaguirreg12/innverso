import { CRYPTO_ACTIONS } from '@/components/business/CryptoDetails/constants';
import { CryptoMarketData } from '@/lib/types/market';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export interface GetCryptoResponse {
  data: CryptoMarketData[];
  pagination: {
    limit: number;
    offset: number;
    total: number;
    previousOffset: number | null;
    nextOffset: number | null;
    totalPages: number;
  };
}

export interface GetCryptoRequestVariables {
  limit?: number;
  offset?: number;
}

const MOCK_CRYPTO: GetCryptoResponse = {
  data: [...CRYPTO_ACTIONS],
  pagination: {
    limit: 12,
    offset: 0,
    total: 12,
    previousOffset: null,
    nextOffset: null,
    totalPages: 1
  }
};

export const useCrypto = createQuery<
  GetCryptoResponse | undefined,
  GetCryptoRequestVariables,
  ApiErrorResponse<GetCryptoResponse>
>({
  queryKey: ['/crypto'],
  fetcher: async () => MOCK_CRYPTO
});
