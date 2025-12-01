import { createCryptoWithdrawalQuote } from '@/lib/services/crypto';
import { CreateCryptoWithdrawalQuoteRequest, CryptoWithdrawalQuoteResponse } from '@/lib/types/crypto';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useCreateCryptoWithdrawalQuote() {
  const queryClient = useQueryClient();

  return useMutation<
    CryptoWithdrawalQuoteResponse,
    ApiErrorResponse<CryptoWithdrawalQuoteResponse>,
    CreateCryptoWithdrawalQuoteRequest
  >({
    mutationKey: ['createCryptoWithdrawalQuote'],
    mutationFn: (variables: CreateCryptoWithdrawalQuoteRequest) => createCryptoWithdrawalQuote(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/crypto/withdrawal/quote'] });
    }
  });
}

