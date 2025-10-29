import { buyRealEstate } from '@/lib/services/realState';
import { BuyRealEstateRequestVariables, BuyRealEstateResponse } from '@/lib/types/realEstate';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ApiErrorResponse } from 'apisauce';

export function useBuyRealEstate() {
  const queryClient = useQueryClient();

  return useMutation<
    BuyRealEstateResponse,
    ApiErrorResponse<BuyRealEstateResponse>,
    BuyRealEstateRequestVariables
  >({
    mutationKey: ['buyRealEstate'],
    mutationFn: async (variables: BuyRealEstateRequestVariables) => {
      const response = await buyRealEstate(variables);

      if (response.ok && response.data) {
        return response.data;
      }

      throw new Error(response.problem || 'Failed to buy real estate');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/real-estate/holdings'] });
    }
  });
}
