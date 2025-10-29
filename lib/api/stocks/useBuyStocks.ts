import { buyStocks } from '@/lib/services/stocks';
import { StocksRequestVariables, StocksResponse } from '@/lib/types/stocks';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ApiErrorResponse } from 'apisauce';

import { handleServerResponse } from '../handleServerResponse';

export function useBuyStocks() {
  const queryClient = useQueryClient();

  return useMutation<StocksResponse, ApiErrorResponse<StocksResponse>, StocksRequestVariables>({
    mutationKey: ['buyStocks'],
    mutationFn: (variables: StocksRequestVariables) => buyStocks(variables).then(handleServerResponse),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/stocks-obtainer'] });
    }
  });
}
