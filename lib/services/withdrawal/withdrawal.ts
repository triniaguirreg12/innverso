import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import {
  AddBankAccountRequest,
  BankAccount,
  CalculateWithdrawalFeeRequest,
  CalculateWithdrawalFeeResponse,
  DeleteBankAccountRequest,
  GetAvailableBanksResponse,
  GetAvailableInstitutionsResponse,
  Institution,
  SetWithdrawalRequest,
  SetWithdrawalResponse
} from '@/lib/types/withdrawal';

/**
 * Calculate withdrawal fee and get quote
 * POST /withdrawal/calculate
 */
export const calculateWithdrawalFee = async (
  data: CalculateWithdrawalFeeRequest
): Promise<CalculateWithdrawalFeeResponse> => {
  const response = await api.post<CalculateWithdrawalFeeResponse, CalculateWithdrawalFeeRequest>(
    `/withdrawal/calculate`,
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to calculate withdrawal fee');
};

/**
 * Execute withdrawal transaction
 * POST /withdrawal/set
 */
export const setWithdrawal = async (data: SetWithdrawalRequest): Promise<SetWithdrawalResponse> => {
  const response = await api.post<SetWithdrawalResponse, SetWithdrawalRequest>(
    `/withdrawal/set`,
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to execute withdrawal');
};

/**
 * Get available bank accounts
 * GET /payment_gateway/banks/account
 */
export const getAvailableBanks = async (
  currencySymbol?: string
): Promise<BankAccount[]> => {
  const params = currencySymbol ? { currencySymbol } : {};
  const response = await api.get<GetAvailableBanksResponse>(
    `/payment_gateway/banks/account`,
    params
  );

  if (response.ok && response.data) {
    return response.data.data;
  }

  throw new Error(response.problem || 'Failed to fetch available banks');
};

/**
 * Add a new bank account
 * POST /payment_gateway/banks/account
 */
export const addBankAccount = async (data: AddBankAccountRequest): Promise<BankAccount> => {
  const response = await api.post<BankAccount, AddBankAccountRequest>(
    `/payment_gateway/banks/account`,
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to add bank account');
};

/**
 * Delete a bank account
 * DELETE /payment_gateway/banks/account
 */
export const deleteBankAccount = async (
  data: DeleteBankAccountRequest
): Promise<boolean> => {
  const response = await api.delete<{ success: boolean }>(
    `/payment_gateway/banks/account`,
    {},
    { data }
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok) {
    return true;
  }

  throw new Error(response.problem || 'Failed to delete bank account');
};

/**
 * Get available institutions for bank account creation
 * GET /payment_gateway/banks/available
 */
export const getAvailableInstitutions = async (
  countryCode?: string,
  name?: string
): Promise<Institution[]> => {
  const params: any = {};
  if (countryCode) params.countryCode = countryCode;
  if (name) params.name = name;

  const response = await api.get<GetAvailableInstitutionsResponse>(
    `/payment_gateway/banks/available`,
    params
  );

  if (response.ok && response.data) {
    return response.data.data;
  }

  throw new Error(response.problem || 'Failed to fetch available institutions');
};

