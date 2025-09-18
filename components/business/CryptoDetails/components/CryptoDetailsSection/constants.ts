import { formatUsdValue } from '@/utils/format';

import { Crypto } from '../../types';

export const CRYPTO_DETAILS_SECTIONS = [
  { name: 'symbol', getter: (crypto: Crypto) => crypto.symbol },
  { name: 'name', getter: (crypto: Crypto) => crypto.name },
  {
    name: 'maxPrice',
    getter: (crypto: Crypto, actualHistoricalPrices: Crypto['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.maxPrice)
  },
  {
    name: 'minPrice',
    getter: (crypto: Crypto, actualHistoricalPrices: Crypto['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.minPrice)
  },
  {
    name: 'volumeInPeriod',
    getter: (crypto: Crypto, actualHistoricalPrices: Crypto['historicalPrices'][0]) =>
      actualHistoricalPrices.volumeInPeriod
  },
  {
    name: 'openPrice',
    getter: (crypto: Crypto, actualHistoricalPrices: Crypto['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.openPrice)
  },
  {
    name: 'closePrice',
    getter: (crypto: Crypto, actualHistoricalPrices: Crypto['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.closePrice)
  }
] as {
  name: keyof Crypto;
  getter: (crypto: Crypto, actualHistoricalPrices: Crypto['historicalPrices'][0]) => string;
}[];
