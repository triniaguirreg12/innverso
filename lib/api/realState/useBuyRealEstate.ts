import { buyRealEstate } from '@/lib/services/realState';
import { BuyRealEstateRequestVariables, BuyRealEstateResponse } from '@/lib/types/realEstate';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ApiErrorResponse } from 'apisauce';

import { handleServerResponse } from '../handleServerResponse';

export function useBuyRealEstate() {
  const queryClient = useQueryClient();

  return useMutation<
    BuyRealEstateResponse,
    ApiErrorResponse<BuyRealEstateResponse>,
    BuyRealEstateRequestVariables
  >({
    mutationKey: ['buyRealEstate'],
    mutationFn: (variables: BuyRealEstateRequestVariables) =>
      buyRealEstate(variables).then(handleServerResponse),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/real-estate/holdings'] });
      queryClient.invalidateQueries({ queryKey: ['/portfolio'] });
    }
  });
}
