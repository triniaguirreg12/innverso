import { Action } from '@/lib/types/actions';
import { formatUsdValue } from '@/utils/format';

export const ACTION_DETAILS_SECTIONS = [
  { name: 'section', getter: (action: Action) => action.section },
  { name: 'subSection', getter: (action: Action) => action.subSection },
  {
    name: 'maxPrice',
    getter: (action: Action, actualHistoricalPrices: Action['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.maxPrice)
  },
  {
    name: 'minPrice',
    getter: (action: Action, actualHistoricalPrices: Action['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.minPrice)
  },
  {
    name: 'volumeInPeriod',
    getter: (action: Action, actualHistoricalPrices: Action['historicalPrices'][0]) =>
      actualHistoricalPrices.volumeInPeriod
  },
  {
    name: 'openPrice',
    getter: (action: Action, actualHistoricalPrices: Action['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.openPrice)
  },
  {
    name: 'closePrice',
    getter: (action: Action, actualHistoricalPrices: Action['historicalPrices'][0]) =>
      formatUsdValue(actualHistoricalPrices.closePrice)
  }
] as {
  name: keyof Action;
  getter: (action: Action, actualHistoricalPrices: Action['historicalPrices'][0]) => string;
}[];
