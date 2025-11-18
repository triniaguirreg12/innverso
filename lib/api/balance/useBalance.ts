import { getBalance, getEmployeeBalance, getExchangeRates } from '@/lib/services/balance';
import {
  BalanceResponse,
  EmployeeBalanceResponse,
  ExchangeRateRequest,
  ExchangeRateResponse,
  GetBalanceRequest
} from '@/lib/types/balance';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

/**
 * Hook to get user balance
 * GET /payment_gateway/balance
 */
export const useBalance = createQuery<
  BalanceResponse,
  GetBalanceRequest,
  ApiErrorResponse<BalanceResponse>
>({
  queryKey: ['/payment_gateway/balance'],
  fetcher: (variables) => getBalance(variables)
});

/**
 * Hook to get exchange rates
 * POST /payment_gateway/exchange
 */
export const useExchangeRates = createQuery<
  ExchangeRateResponse,
  ExchangeRateRequest,
  ApiErrorResponse<ExchangeRateResponse>
>({
  queryKey: ['/payment_gateway/exchange'],
  fetcher: (variables) => getExchangeRates(variables)
});

/**
 * Hook to get employee balance
 * GET /payment_gateway/employee/balance
 */
export const useEmployeeBalance = createQuery<
  EmployeeBalanceResponse,
  { currencyCode: string },
  ApiErrorResponse<EmployeeBalanceResponse>
>({
  queryKey: ['/payment_gateway/employee/balance'],
  fetcher: (variables) => getEmployeeBalance(variables.currencyCode)
});

