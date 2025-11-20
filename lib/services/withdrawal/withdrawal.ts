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
  MakeWithdrawalRequest,
  MakeWithdrawalResponse,
  SetWithdrawalRequest,
  SetWithdrawalResponse,
  StartKadoWithdrawalRequest,
  StartKadoWithdrawalResponse
} from '@/lib/types/withdrawal';

/**
 * Calculate withdrawal fee and get quote
 * POST /withdrawal/calculate
 */
export const calculateWithdrawalFee = async (
  data: CalculateWithdrawalFeeRequest
): Promise<CalculateWithdrawalFeeResponse> => {
  try {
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

    console.error('[calculateWithdrawalFee] Error:', response.problem);
    throw new Error(response.problem || 'Failed to calculate withdrawal fee');
  } catch (error) {
    console.error('[calculateWithdrawalFee] Error:', error);
    throw error;
  }
};

/**
 * Execute withdrawal transaction
 * POST /withdrawal/set
 */
export const setWithdrawal = async (data: SetWithdrawalRequest): Promise<SetWithdrawalResponse> => {
  try {
    const response = await api.post<SetWithdrawalResponse, any>(`/withdrawal/set`, data);

    const requestId = response.headers?.[REQUEST_ID_HEADER];
    if (requestId) {
      authActions.setRequestId(requestId);
    }

    if (response.ok && response.data) {
      return response.data;
    }

    console.error('[setWithdrawal] Error:', response.problem);
    throw new Error(response.problem || 'Failed to execute withdrawal');
  } catch (error) {
    console.error('[setWithdrawal] Error:', error);
    throw error;
  }
};

/**
 * Execute Movemoney withdrawal transaction
 * POST /withdrawal/make
 */
export const makeWithdrawal = async (data: MakeWithdrawalRequest): Promise<MakeWithdrawalResponse> => {
  try {
    const response = await api.post<MakeWithdrawalResponse, MakeWithdrawalRequest>(`/withdrawal/make`, data);
    console.log('DAVOLOG makeWithdrawal response', response.data);
    const requestId = response.headers?.[REQUEST_ID_HEADER];
    if (requestId) {
      authActions.setRequestId(requestId);
    }

    if (response.ok && response.data) {
      return response.data;
    }

    throw new Error(response.problem || 'Failed to execute Movemoney withdrawal');
  } catch (error) {
    throw error;
  }
};

/**
 * Get available bank accounts
 * GET /payment_gateway/banks/account
 */
export const getAvailableBanks = async (currencySymbol?: string): Promise<BankAccount[]> => {
  const params = currencySymbol ? { currencySymbol } : {};
  const response = await api.get<GetAvailableBanksResponse>(`/payment_gateway/banks/account`, params);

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
  const response = await api.post<BankAccount, AddBankAccountRequest>(`/payment_gateway/banks/account`, data);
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
export const deleteBankAccount = async (data: DeleteBankAccountRequest): Promise<boolean> => {
  const response = await api.delete<{ success: boolean }>(`/payment_gateway/banks/account`, {}, { data });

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

/**
 * Start Kado withdrawal flow
 * POST /withdrawal/kado/start
 */
export const startKadoWithdrawal = async (
  data: StartKadoWithdrawalRequest
): Promise<StartKadoWithdrawalResponse> => {
  try {
    const response = await api.post<StartKadoWithdrawalResponse, StartKadoWithdrawalRequest>(
      `/withdrawal/kado/start`,
      data
    );

    const requestId = response.headers?.[REQUEST_ID_HEADER];
    if (requestId) {
      authActions.setRequestId(requestId);
    }

    if (response.ok && response.data) {
      return response.data;
    }

    console.error('[startKadoWithdrawal] Error:', response.problem);
    throw new Error(response.problem || 'Failed to start Kado withdrawal');
  } catch (error) {
    console.error('[startKadoWithdrawal] Error:', error);
    throw error;
  }
};
