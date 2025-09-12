import { RealEstateItemPropsData } from '@/lib/types/realEstate';
import { useQueryClient } from '@tanstack/react-query';
import { createQuery } from 'react-query-kit';

export const useSelectedRealEstate = createQuery<RealEstateItemPropsData | null, void, Error>({
  queryKey: ['selectedRealEstate'],
  fetcher: () => {
    return null;
  },
  enabled: false
});

export const useSetSelectedRealEstate = () => {
  const queryClient = useQueryClient();

  const setSelectedRealEstate = (item: RealEstateItemPropsData | null) => {
    queryClient.setQueryData(['selectedRealEstate'], item);
  };

  return { setSelectedRealEstate };
};
