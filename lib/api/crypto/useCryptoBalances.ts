import { getCryptoBalances } from '@/lib/services/crypto';
import { GetCryptoBalancesResponse } from '@/lib/types/crypto';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const useCryptoBalances = createQuery<
  GetCryptoBalancesResponse,
  void,
  ApiErrorResponse<GetCryptoBalancesResponse>
>({
  queryKey: ['/crypto/balances'],
  fetcher: async () => getCryptoBalances()
});
