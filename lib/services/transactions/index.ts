import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import { GetTransactionsRequest, GetTransactionsResponse } from '@/lib/types/transactions';

/**
 * Get user transactions
 * GET /payment_gateway/transactions
 */
export const getTransactions = async (
  params?: GetTransactionsRequest
): Promise<GetTransactionsResponse> => {
  const queryParams: Record<string, string> = {};

  if (params?.limit) {
    queryParams.limit = params.limit.toString();
  }

  if (params?.search_after) {
    queryParams.search_after = params.search_after.toString();
  }

  if (params?.search_term) {
    queryParams.search_term = params.search_term;
  }

  if (params?.start_date) {
    queryParams.start_date = params.start_date;
  }

  if (params?.end_date) {
    queryParams.end_date = params.end_date;
  }

  // Handle multiple types as repeated query parameters
  let url = '/payment_gateway/transactions';
  const urlParams = new URLSearchParams();

  Object.entries(queryParams).forEach(([key, value]) => {
    urlParams.append(key, value);
  });

  if (params?.types && params.types.length > 0) {
    params.types.forEach((type) => {
      urlParams.append('types', type);
    });
  }

  const queryString = urlParams.toString();
  if (queryString) {
    url += `?${queryString}`;
  }

  const response = await api.get<GetTransactionsResponse>(url);

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get transactions');
};
