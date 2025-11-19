import { getBalance, getEmployeeBalance, getExchangeRates } from '@/lib/services/balance';
import { balanceActions } from '@/lib/store';
import {
  BalanceResponse,
  EmployeeBalanceResponse,
  ExchangeRateRequest,
  ExchangeRateResponse,
  GetBalanceRequest
} from '@/lib/types/balance';
import { useQuery } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

/**
 * Hook to get user balance and update store
 * GET /payment_gateway/balance
 */
export function useBalance(variables?: GetBalanceRequest, enabled: boolean = true) {
  return useQuery<BalanceResponse, ApiErrorResponse<BalanceResponse>>({
    queryKey: ['/payment_gateway/balance', variables],
    queryFn: async () => {
      const data = await getBalance(variables);

      // Update balance store with backend data
      if (data?.settled !== undefined) {
        balanceActions.updateCurrentBalance(data.settled);
      }

      // Update stocks balance if fixedBalance is provided
      if (data?.fixedBalance !== undefined) {
        balanceActions.updateStocksBalance(data.fixedBalance);
      }

      return data;
    },
    enabled,
    retry: true
  });
}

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
  fetcher: variables => getExchangeRates(variables)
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
  fetcher: variables => getEmployeeBalance(variables.currencyCode)
});
