import { getRetailersByLocation } from '@/lib/services/deposit/retailers';
import type { GetRetailersRequest, RetailerGroup } from '@/lib/types/deposit';
import { useMutation } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useGetRetailersByLocation() {
  return useMutation<{ retailerGroups: RetailerGroup[] }, ApiErrorResponse<any>, GetRetailersRequest>({
    mutationKey: ['getRetailersByLocation'],
    mutationFn: (variables: GetRetailersRequest) => getRetailersByLocation(variables)
  });
}

