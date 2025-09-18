import { TimePeriodType } from '@/lib/types/market';

export const TIME_PERIODS = [
  { id: '24H', label: '24H', type: TimePeriodType.LAST_DAY },
  { id: '3D', label: '3D', type: TimePeriodType.LAST_3_DAYS },
  { id: '1W', label: '1W', type: TimePeriodType.LAST_WEEK },
  { id: '1M', label: '1M', type: TimePeriodType.LAST_MONTH },
  { id: '6M', label: '6M', type: TimePeriodType.LAST_6_MONTHS },
  { id: '1Y', label: '1Y', type: TimePeriodType.LAST_YEAR }
];

export const STARTING_TIMESTAMP = 1715328000;
