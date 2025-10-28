import { buyStocks } from '@/lib/services/stocks';
import { StocksRequestVariables, StocksResponse } from '@/lib/types/stocks';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ApiErrorResponse } from 'apisauce';

export function useBuyStocks() {
  const queryClient = useQueryClient();

  return useMutation<StocksResponse, ApiErrorResponse<StocksResponse>, StocksRequestVariables>({
    mutationKey: ['buyStocks'],
    mutationFn: async (variables: StocksRequestVariables) => {
      const response = await buyStocks(variables);

      if (response.ok && response.data) {
        return response.data;
      }

      throw new Error(response.problem || 'Failed to buy stocks');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/stocks-obtainer'] });
    }
  });
}
