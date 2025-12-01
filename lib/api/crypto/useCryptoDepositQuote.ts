import { createCryptoDepositQuote } from '@/lib/services/crypto';
import { CreateCryptoDepositQuoteRequest, CryptoDepositQuoteResponse } from '@/lib/types/crypto';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useCreateCryptoDepositQuote() {
  const queryClient = useQueryClient();

  return useMutation<
    CryptoDepositQuoteResponse,
    ApiErrorResponse<CryptoDepositQuoteResponse>,
    CreateCryptoDepositQuoteRequest
  >({
    mutationKey: ['createCryptoDepositQuote'],
    mutationFn: (variables: CreateCryptoDepositQuoteRequest) => createCryptoDepositQuote(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/crypto/deposit/quote'] });
    }
  });
}
