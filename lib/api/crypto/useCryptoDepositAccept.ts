import {
  acceptCryptoDepositWithBankAccount,
  acceptCryptoDepositWithUrl
} from '@/lib/services/crypto';
import {
  AcceptCryptoDepositRequest,
  CryptoDepositBankResponse,
  CryptoDepositUrlResponse
} from '@/lib/types/crypto';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useAcceptCryptoDepositWithUrl() {
  const queryClient = useQueryClient();

  return useMutation<
    CryptoDepositUrlResponse,
    ApiErrorResponse<CryptoDepositUrlResponse>,
    AcceptCryptoDepositRequest
  >({
    mutationKey: ['acceptCryptoDepositWithUrl'],
    mutationFn: (variables: AcceptCryptoDepositRequest) => acceptCryptoDepositWithUrl(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/crypto/deposit/accept/url'] });
    }
  });
}

export function useAcceptCryptoDepositWithBankAccount() {
  const queryClient = useQueryClient();

  return useMutation<
    CryptoDepositBankResponse,
    ApiErrorResponse<CryptoDepositBankResponse>,
    AcceptCryptoDepositRequest
  >({
    mutationKey: ['acceptCryptoDepositWithBankAccount'],
    mutationFn: (variables: AcceptCryptoDepositRequest) =>
      acceptCryptoDepositWithBankAccount(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/crypto/deposit/accept/bank-account'] });
    }
  });
}

