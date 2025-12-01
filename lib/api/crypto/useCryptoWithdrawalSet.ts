import { setCryptoWithdrawal } from '@/lib/services/crypto';
import { SetCryptoWithdrawalRequest, SetCryptoWithdrawalResponse } from '@/lib/types/crypto';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useSetCryptoWithdrawal() {
  const queryClient = useQueryClient();

  return useMutation<
    SetCryptoWithdrawalResponse,
    ApiErrorResponse<SetCryptoWithdrawalResponse>,
    SetCryptoWithdrawalRequest
  >({
    mutationKey: ['setCryptoWithdrawal'],
    mutationFn: (variables: SetCryptoWithdrawalRequest) => setCryptoWithdrawal(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/crypto/withdrawal/set'] });
      queryClient.invalidateQueries({ queryKey: ['/crypto/balances'] });
    }
  });
}

