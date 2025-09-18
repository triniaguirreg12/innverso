import { formatUsdValue } from '@/utils/format';

import { CryptoAction } from '../../types';

export const CRYPTO_DETAILS_SECTIONS = [
  { name: 'symbol', getter: (crypto: CryptoAction) => crypto.symbol },
  { name: 'name', getter: (crypto: CryptoAction) => crypto.name },
  {
    name: 'maxPrice',
    getter: (crypto: CryptoAction, actualHistoricalPrices: CryptoAction['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.maxPrice)
  },
  {
    name: 'minPrice',
    getter: (crypto: CryptoAction, actualHistoricalPrices: CryptoAction['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.minPrice)
  },
  {
    name: 'volumeInPeriod',
    getter: (crypto: CryptoAction, actualHistoricalPrices: CryptoAction['historicalPrices'][0]) =>
      actualHistoricalPrices.volumeInPeriod
  },
  {
    name: 'openPrice',
    getter: (crypto: CryptoAction, actualHistoricalPrices: CryptoAction['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.openPrice)
  },
  {
    name: 'closePrice',
    getter: (crypto: CryptoAction, actualHistoricalPrices: CryptoAction['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.closePrice)
  }
] as {
  name: keyof CryptoAction;
  getter: (crypto: CryptoAction, actualHistoricalPrices: CryptoAction['historicalPrices'][0]) => string;
}[];
