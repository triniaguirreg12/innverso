import { createCashDeposit } from '@/lib/services/deposit/cashDeposit';
import type { CashDepositResponse, CreateCashDepositRequest } from '@/lib/types/deposit';
import { useMutation } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useCreateCashDeposit() {
  return useMutation<
    CashDepositResponse,
    ApiErrorResponse<CashDepositResponse>,
    CreateCashDepositRequest
  >({
    mutationKey: ['createCashDeposit'],
    mutationFn: (variables: CreateCashDepositRequest) => createCashDeposit(variables)
  });
}

