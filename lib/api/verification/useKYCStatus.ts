import { handleServerResponse } from '@/lib/api/handleServerResponse';
import { requestKYCStatus } from '@/lib/services/auth/auth';
import { KYCVerifiedInformation } from '@/lib/types/verification';
import { useQuery } from '@tanstack/react-query';

export function useKYCStatus(enabled: boolean = false) {
  return useQuery<KYCVerifiedInformation>({
    queryKey: ['kycStatus'],
    queryFn: async () => {
      const response = await requestKYCStatus();
      console.log('KYC status response:', response);
      return handleServerResponse(response as any);
    },
    enabled,
    refetchInterval: enabled ? 7000 : false,
    retry: true,
    retryDelay: 7000
  });
}
