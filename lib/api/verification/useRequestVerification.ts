import { handleServerResponse } from '@/lib/api/handleServerResponse';
import { requestVerificationSession } from '@/lib/services/auth/auth';
import { RequestVerificationRequestVariables, RequestVerificationResponse } from '@/lib/types/verification';
import { useMutation } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useRequestVerification() {
  return useMutation<
    RequestVerificationResponse,
    ApiErrorResponse<RequestVerificationResponse>,
    RequestVerificationRequestVariables
  >({
    mutationKey: ['kycLink'],
    mutationFn: async (variables: RequestVerificationRequestVariables) => {
      const response = await requestVerificationSession(variables);
      return handleServerResponse(response as any);
    }
  });
}
