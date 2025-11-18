import { getTransactions } from '@/lib/services/transactions';
import type { GetTransactionsRequest, GetTransactionsResponse } from '@/lib/types/transactions';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

/**
 * Hook to get user transactions
 * GET /payment_gateway/transactions
 */
export const useTransactions = createQuery<
  GetTransactionsResponse,
  GetTransactionsRequest,
  ApiErrorResponse<GetTransactionsResponse>
>({
  queryKey: ['/payment_gateway/transactions'],
  fetcher: (variables) => getTransactions(variables)
});
