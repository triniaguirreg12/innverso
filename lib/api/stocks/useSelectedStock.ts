import { StockItemPropsData } from '@/lib/types/stocks';
import { useQueryClient } from '@tanstack/react-query';
import { createQuery } from 'react-query-kit';

export const useSelectedStock = createQuery<StockItemPropsData | null, void, Error>({
  queryKey: ['selectedStock'],
  fetcher: () => {
    return null;
  },
  enabled: false
});

export const useSetSelectedStock = () => {
  const queryClient = useQueryClient();

  const setSelectedStock = (item: StockItemPropsData | null) => {
    queryClient.setQueryData(['selectedStock'], item);
  };

  return { setSelectedStock };
};
