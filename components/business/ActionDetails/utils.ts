import { Action } from '@/lib/types/actions';
import { SvgProps } from 'react-native-svg';

import { STARTING_TIMESTAMP, TimePeriodType } from './constants';

export const getPercentageAndDifferencePerValue = (
  initialValue: number,
  finalValue: number
): { percentage: number; difference: number } => {
  const percentage = ((finalValue - initialValue) / initialValue) * 100;
  const difference = finalValue - initialValue;
  return { percentage, difference };
};

const getVolumeInPeriod = (lastPrice: number) =>
  Number((lastPrice * 0.1 + Math.random() * lastPrice * 0.8).toFixed(0));

const getLengthByType = (type: TimePeriodType) => {
  switch (type) {
    case TimePeriodType.LAST_DAY:
      return 24;
    case TimePeriodType.LAST_3_DAYS:
      return 24 * 3;
    case TimePeriodType.LAST_WEEK:
      return 24 * 7;
    case TimePeriodType.LAST_MONTH:
      return 30;
    case TimePeriodType.LAST_6_MONTHS:
      return 30 * 6;
    case TimePeriodType.LAST_YEAR:
      return 12;
  }
};

const getIntervalByType = (type: TimePeriodType) => {
  switch (type) {
    case TimePeriodType.LAST_DAY:
    case TimePeriodType.LAST_3_DAYS:
      return 3600;
    case TimePeriodType.LAST_WEEK:
      return 3600 * 3;
    case TimePeriodType.LAST_MONTH:
      return 3600 * 24;
    case TimePeriodType.LAST_6_MONTHS:
      return 3600 * 24;
    case TimePeriodType.LAST_YEAR:
      return 3600 * 24 * 30;
  }
};

const createRandomHistoricalPrices = (lastPrice: number) =>
  Object.values(TimePeriodType).map(type => {
    const length = getLengthByType(type);
    const values = Array.from({ length }).map((_, index) => ({
      timestamp: STARTING_TIMESTAMP + index * getIntervalByType(type),
      price: index === length - 1 ? lastPrice : lastPrice * (0.8 + Math.random() * 0.4)
    }));
    return {
      type: type as string,
      maxPrice: Math.max(...values.map(value => value.price)),
      minPrice: Math.min(...values.map(value => value.price)),
      volumeInPeriod: Number((lastPrice * 0.1 + Math.random() * lastPrice * 0.8).toFixed(0)),
      openPrice: values[0].price,
      closePrice: values[values.length - 1].price,
      values
    };
  });

export const createAction = (
  lastPrice: number,
  action: {
    id: string;
    ticker: string;
    name: string;
    lastPrice: number;
    lastYieldPercentage: number;
    section: string;
    subSection: string;
    icon: React.FC<SvgProps>;
    activity: string;
    marketCap: number;
  }
) => {
  const historicalPrices = createRandomHistoricalPrices(lastPrice);
  const lastDayHistoricalPrices = historicalPrices.find(price => price.type === TimePeriodType.LAST_DAY);
  const { percentage } = getPercentageAndDifferencePerValue(
    lastDayHistoricalPrices?.openPrice || 0,
    lastDayHistoricalPrices?.closePrice || 0
  );
  return {
    ...action,
    historicalPrices,
    intradayVariation: percentage
  };
};
