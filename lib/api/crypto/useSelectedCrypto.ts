import { CryptoMarketData } from '@/components/business/PortfolioMain/constants';
import { useQueryClient } from '@tanstack/react-query';
import { createQuery } from 'react-query-kit';

export const useSelectedCrypto = createQuery<CryptoMarketData | null, void, Error>({
  queryKey: ['selectedCrypto'],
  fetcher: () => {
    return null;
  },
  enabled: false
});

export const useSetSelectedCrypto = () => {
  const queryClient = useQueryClient();

  const setSelectedCrypto = (item: CryptoMarketData | null) => {
    queryClient.setQueryData(['selectedCrypto'], item);
  };

  return { setSelectedCrypto };
};
