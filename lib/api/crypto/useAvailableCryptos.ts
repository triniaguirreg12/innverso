import { getAvailableCryptos } from '@/lib/services/crypto';
import { GetAvailableCryptosResponse } from '@/lib/types/crypto';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export const useAvailableCryptos = createQuery<
  GetAvailableCryptosResponse,
  void,
  ApiErrorResponse<GetAvailableCryptosResponse>
>({
  queryKey: ['/crypto/available'],
  fetcher: async () => getAvailableCryptos()
});

