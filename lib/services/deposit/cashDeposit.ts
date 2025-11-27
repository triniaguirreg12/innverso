import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import type { CashDepositResponse, CreateCashDepositRequest } from '@/lib/types/deposit';

/**
 * Create cash deposit
 * POST /deposit/cash
 */
export const createCashDeposit = async (
  data: CreateCashDepositRequest
): Promise<CashDepositResponse> => {
  const response = await api.post<CashDepositResponse, CreateCashDepositRequest>(
    `/deposit/cash`,
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to create cash deposit');
};

