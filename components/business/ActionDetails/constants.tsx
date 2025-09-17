import AppleIcon from '@/assets/svg/equities/apple.svg';
import MicrosoftIcon from '@/assets/svg/equities/microsoft.svg';
import TeslaIcon from '@/assets/svg/equities/tesla.svg';

import { Action } from './types';

export enum TimePeriodType {
  LAST_DAY = 'lastDay',
  LAST_3_DAYS = 'last3Days',
  LAST_WEEK = 'lastWeek',
  LAST_MONTH = 'lastMonth',
  LAST_6_MONTHS = 'last6Months',
  LAST_YEAR = 'lastYear'
}

export const TIME_PERIODS = [
  { id: '24H', label: '24H', type: TimePeriodType.LAST_DAY },
  { id: '3D', label: '3D', type: TimePeriodType.LAST_3_DAYS },
  { id: '1W', label: '1W', type: TimePeriodType.LAST_WEEK },
  { id: '1M', label: '1M', type: TimePeriodType.LAST_MONTH },
  { id: '6M', label: '6M', type: TimePeriodType.LAST_6_MONTHS },
  { id: '1Y', label: '1Y', type: TimePeriodType.LAST_YEAR }
];

const STARTING_TIMESTAMP = 1715328000;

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
      price: index === length - 1 ? lastPrice : Math.random() * 100
    }));
    return {
      type: type as string,
      maxPrice: Math.max(...values.map(value => value.price)),
      minPrice: Math.min(...values.map(value => value.price)),
      volumeInPeriod: Number((Math.random() * 100).toFixed(0)),
      openPrice: values[0].price,
      closePrice: values[values.length - 1].price,
      values
    };
  });

export const ACTIONS: Action[] = [
  {
    id: '1',
    ticker: 'AAPL',
    name: 'Apple Inc.',
    section: 'Technology',
    subSection: 'Consumer Electronics',
    lastPrice: 238.15,
    lastYieldPercentage: 20.2,
    historicalPrices: createRandomHistoricalPrices(30),
    icon: AppleIcon,
    activity: 'Tecnología',
    marketCap: 3.53,
    intradayVariation: 0.6
  },
  {
    id: '2',
    ticker: 'MSFT',
    name: 'Microsoft Corp.',
    section: 'Technology',
    subSection: 'Software',
    lastPrice: 509.04,
    lastYieldPercentage: 5.2,
    historicalPrices: createRandomHistoricalPrices(10),
    activity: 'Tecnología',
    icon: MicrosoftIcon,
    marketCap: 3.78,
    intradayVariation: -1.2
  },
  {
    id: '3',
    ticker: 'TSLA',
    name: 'Tesla inc.',
    section: 'Technology',
    subSection: 'Automotive',
    lastPrice: 421.62,
    lastYieldPercentage: 10.2,
    historicalPrices: createRandomHistoricalPrices(20),
    icon: TeslaIcon,
    activity: 'Consumo Cíclico',
    marketCap: 1.4,
    intradayVariation: 2.8
  }
];
