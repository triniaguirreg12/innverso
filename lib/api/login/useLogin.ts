import { checkAuth, sendOtp, verifyOtp } from '@/lib/services/auth/auth';
import type {
  CheckUserAuthenticatedResponse,
  SendOtpRequestVariables,
  SendOtpResponse,
  VerifyOtpRequestVariables,
  VerifyOtpResponse
} from '@/lib/types/login';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';
import { createQuery } from 'react-query-kit';

export function useSendOtp() {
  const queryClient = useQueryClient();

  return useMutation<SendOtpResponse, ApiErrorResponse<SendOtpResponse>, SendOtpRequestVariables>({
    mutationKey: ['sendOtp'],
    mutationFn: (variables: SendOtpRequestVariables) => sendOtp(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/auth/otp/validate'] });
    }
  });
}

export function useVerifyOtp() {
  const queryClient = useQueryClient();

  return useMutation<VerifyOtpResponse, ApiErrorResponse<VerifyOtpResponse>, VerifyOtpRequestVariables>({
    mutationKey: ['verifyOtp'],
    mutationFn: (variables: VerifyOtpRequestVariables) => verifyOtp(variables),
    onSuccess: () => {
      // Invalidate auth check query to trigger re-check after successful OTP verification
      queryClient.invalidateQueries({ queryKey: ['/users/current'] });
    }
  });
}

export const useCheckAuth = createQuery<
  CheckUserAuthenticatedResponse | null,
  void,
  ApiErrorResponse<CheckUserAuthenticatedResponse>
>({
  queryKey: ['/users/current'],
  fetcher: () => checkAuth()
});
