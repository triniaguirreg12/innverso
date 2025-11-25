import {
  addBankAccount,
  calculateWithdrawalFee,
  deleteBankAccount,
  getAvailableBanks,
  getAvailableInstitutions,
  makeWithdrawal,
  setWithdrawal,
  startKadoWithdrawal
} from '@/lib/services/withdrawal';
import {
  AddBankAccountRequest,
  BankAccount,
  CalculateWithdrawalFeeRequest,
  CalculateWithdrawalFeeResponse,
  DeleteBankAccountRequest,
  Institution,
  MakeWithdrawalRequest,
  MakeWithdrawalResponse,
  SetWithdrawalRequest,
  SetWithdrawalResponse,
  StartKadoWithdrawalRequest,
  StartKadoWithdrawalResponse
} from '@/lib/types/withdrawal';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

/**
 * Hook to calculate withdrawal fee
 * POST /withdrawal/calculate
 */
export function useCalculateWithdrawalFee() {
  const queryClient = useQueryClient();

  return useMutation<
    CalculateWithdrawalFeeResponse,
    ApiErrorResponse<CalculateWithdrawalFeeResponse>,
    CalculateWithdrawalFeeRequest
  >({
    mutationKey: ['calculateWithdrawalFee'],
    mutationFn: (variables: CalculateWithdrawalFeeRequest) => calculateWithdrawalFee(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/withdrawal/calculate'] });
    }
  });
}

/**
 * Hook to execute withdrawal
 * POST /withdrawal/set
 */
export function useSetWithdrawal() {
  const queryClient = useQueryClient();

  return useMutation<SetWithdrawalResponse, ApiErrorResponse<SetWithdrawalResponse>, SetWithdrawalRequest>({
    mutationKey: ['setWithdrawal'],
    mutationFn: (variables: SetWithdrawalRequest) => setWithdrawal(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/withdrawal/set'] });
      queryClient.invalidateQueries({ queryKey: ['availableBanks'] });
    }
  });
}

/**
 * Hook to get available bank accounts
 * GET /payment_gateway/banks/account
 */
export function useGetAvailableBanks(currencySymbol?: string) {
  return useQuery<BankAccount[], ApiErrorResponse<BankAccount[]>>({
    queryKey: ['availableBanks', currencySymbol],
    queryFn: () => getAvailableBanks(currencySymbol),
    staleTime: 1000 * 60 * 5 // 5 minutes
  });
}

/**
 * Hook to add a bank account
 * POST /payment_gateway/banks/account
 */
export function useAddBankAccount() {
  const queryClient = useQueryClient();

  return useMutation<BankAccount, ApiErrorResponse<BankAccount>, AddBankAccountRequest>({
    mutationKey: ['addBankAccount'],
    mutationFn: (variables: AddBankAccountRequest) => addBankAccount(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableBanks'] });
    }
  });
}

/**
 * Hook to delete a bank account
 * DELETE /payment_gateway/banks/account
 */
export function useDeleteBankAccount() {
  const queryClient = useQueryClient();

  return useMutation<boolean, ApiErrorResponse<boolean>, DeleteBankAccountRequest>({
    mutationKey: ['deleteBankAccount'],
    mutationFn: (variables: DeleteBankAccountRequest) => deleteBankAccount(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['availableBanks'] });
    }
  });
}

/**
 * Hook to get available institutions for bank account creation
 * GET /payment_gateway/banks/available
 */
export function useGetAvailableInstitutions(countryCode?: string, name?: string) {
  return useQuery<Institution[], ApiErrorResponse<Institution[]>>({
    queryKey: ['availableInstitutions', countryCode, name],
    queryFn: () => getAvailableInstitutions(countryCode, name),
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: !!countryCode // Only fetch when countryCode is provided
  });
}

/**
 * Hook to start Kado withdrawal flow
 * POST /withdrawal/kado/start
 */
export function useStartKadoWithdrawal() {
  const queryClient = useQueryClient();

  return useMutation<
    StartKadoWithdrawalResponse,
    ApiErrorResponse<StartKadoWithdrawalResponse>,
    StartKadoWithdrawalRequest
  >({
    mutationKey: ['startKadoWithdrawal'],
    mutationFn: (variables: StartKadoWithdrawalRequest) => startKadoWithdrawal(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/withdrawal/kado/start'] });
    }
  });
}

/**
 * Hook to execute Movemoney withdrawal
 * POST /withdrawal/make
 */
export function useMakeWithdrawal() {
  const queryClient = useQueryClient();

  return useMutation<MakeWithdrawalResponse, ApiErrorResponse<MakeWithdrawalResponse>, MakeWithdrawalRequest>(
    {
      mutationKey: ['makeWithdrawal'],
      mutationFn: (variables: MakeWithdrawalRequest) => makeWithdrawal(variables),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['/withdrawal/make'] });
        queryClient.invalidateQueries({ queryKey: ['availableBanks'] });
      }
    }
  );
}
