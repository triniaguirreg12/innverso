import { handleServerResponse } from '@/lib/api/handleServerResponse';
import { convertToFullUser, createSoftUser, getSoftUserMe, patchSoftUserMe } from '@/lib/services/auth/auth';
import {
  CreateSoftUserRequestVariables,
  SoftUserResponse,
  UpdateSoftUserRequestVariables
} from '@/lib/types/auth';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { ApiErrorResponse, ApiResponse } from 'apisauce';

export function useCreateSoftUser() {
  const queryClient = useQueryClient();

  return useMutation<ApiResponse<void>, ApiErrorResponse<void>, CreateSoftUserRequestVariables>({
    mutationKey: ['softUsers'],
    mutationFn: (variables: CreateSoftUserRequestVariables) => createSoftUser(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/soft_users'] });
    }
  });
}

export function useSoftUserMe(enabled: boolean = true) {
  return useQuery<SoftUserResponse, ApiErrorResponse<SoftUserResponse>>({
    queryKey: ['softUser'],
    queryFn: async () => {
      const response = await getSoftUserMe();
      console.log('response', response.data);
      return handleServerResponse(response);
    },
    enabled,
    retry: true
  });
}

export function useUpdateSoftUser() {
  const queryClient = useQueryClient();

  return useMutation<
    ApiResponse<SoftUserResponse>,
    ApiErrorResponse<SoftUserResponse>,
    UpdateSoftUserRequestVariables
  >({
    mutationKey: ['updateSoftUser'],
    mutationFn: (variables: UpdateSoftUserRequestVariables) => patchSoftUserMe(variables),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['softUser'] });
    }
  });
}

export function useConvertToFullUser() {
  const queryClient = useQueryClient();

  return useMutation<ApiResponse<void>, ApiErrorResponse<void>, { partnerId: string }>({
    mutationKey: ['convertToFullUser'],
    mutationFn: ({ partnerId }: { partnerId: string }) => convertToFullUser({ partnerId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['softUser'] });
    }
  });
}
