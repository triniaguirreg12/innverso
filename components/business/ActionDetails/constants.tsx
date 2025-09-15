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
      return 7;
    case TimePeriodType.LAST_MONTH:
      return 30;
    case TimePeriodType.LAST_6_MONTHS:
      return 15 * 6;
    case TimePeriodType.LAST_YEAR:
      return 12;
  }
};

const getIntervalByType = (type: TimePeriodType) => {
  switch (type) {
    case TimePeriodType.LAST_DAY:
      return 3600;
    case TimePeriodType.LAST_3_DAYS:
      return 3600 * 24 * 3;
    case TimePeriodType.LAST_WEEK:
      return 3600 * 24 * 7;
    case TimePeriodType.LAST_MONTH:
      return 3600 * 24 * 30;
    case TimePeriodType.LAST_6_MONTHS:
      return 3600 * 24 * 30 * 6;
    case TimePeriodType.LAST_YEAR:
      return 3600 * 24 * 365;
  }
};

const createRandomHistoricalPrices = () =>
  Object.values(TimePeriodType).map(type => ({
    type,
    maxPrice: 100 + Math.random() * 100,
    minPrice: Math.random() * 100,
    volumeInPeriod: (Math.random() * 100).toFixed(0),
    openPrice: Math.random() * 100,
    closePrice: Math.random() * 100,
    values: Array.from({ length: getLengthByType(type) }).map((_, index) => ({
      timestamp: STARTING_TIMESTAMP + index * getIntervalByType(type),
      price: Math.random() * 100
    }))
  }));

export const ACTIONS: Action[] = [
  {
    id: '1',
    ticker: 'AAPL',
    name: 'Apple Inc.',
    section: 'Technology',
    subSection: 'Consumer Electronics',
    lastPrice: 30,
    lastYieldPercentage: 20.2,
    historicalPrices: createRandomHistoricalPrices()
  },
  {
    id: '2',
    ticker: 'MSFT',
    name: 'Microsoft Corp.',
    section: 'Technology',
    subSection: 'Software',
    lastPrice: 10,
    lastYieldPercentage: 5.2,
    historicalPrices: createRandomHistoricalPrices()
  },
  {
    id: '3',
    ticker: 'TSLA',
    name: 'Tesla inc.',
    section: 'Technology',
    subSection: 'Automotive',
    lastPrice: 20,
    lastYieldPercentage: 10.2,
    historicalPrices: createRandomHistoricalPrices()
  }
];
