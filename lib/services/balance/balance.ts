import api from '@/config/api';
import { REQUEST_ID_HEADER } from '@/constants/auth';
import { authActions } from '@/lib/store';
import {
  BalanceResponse,
  EmployeeBalanceResponse,
  ExchangeRateRequest,
  ExchangeRateResponse,
  GetBalanceRequest
} from '@/lib/types/balance';

/**
 * Get user balance with optional currency conversions
 * GET /payment_gateway/balance
 */
export const getBalance = async (params?: GetBalanceRequest): Promise<BalanceResponse> => {
  const queryParams: Record<string, string> = {};

  if (params?.currencies && params.currencies.length > 0) {
    queryParams.currencies = params.currencies.join(',');
  }

  const response = await api.get<BalanceResponse>('/payment_gateway/balance', queryParams);

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get balance');
};

/**
 * Get exchange rates for currencies
 * POST /payment_gateway/exchange
 */
export const getExchangeRates = async (data: ExchangeRateRequest): Promise<ExchangeRateResponse> => {
  const response = await api.post<ExchangeRateResponse, ExchangeRateRequest>(
    '/payment_gateway/exchange',
    data
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get exchange rates');
};

/**
 * Get employee balance (if applicable)
 * GET /payment_gateway/employee/balance
 */
export const getEmployeeBalance = async (currencyCode: string): Promise<EmployeeBalanceResponse> => {
  const response = await api.get<EmployeeBalanceResponse>(
    `/payment_gateway/employee/balance?currencyCode=${currencyCode}`
  );

  const requestId = response.headers?.[REQUEST_ID_HEADER];
  if (requestId) {
    authActions.setRequestId(requestId);
  }

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to get employee balance');
};

