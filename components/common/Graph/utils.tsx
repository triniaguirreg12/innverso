import { Action, GetStocksInfoByPeriodResponse, HistoricalData } from '@/lib/types/actions';
import { InteractiveBrokerPeriod, TimePeriodType } from '@/lib/types/market';
import { formatHourMinuteSecond } from '@/utils/format';
import { formatDayMonthYear } from '@/utils/format';
import { Text, View } from 'react-native';

export const getDateToUse = <T,>(
  selectedPeriod: T,
  items: { date: Date; value: number }[],
  getPeriodType: (period: T) => string
) => {
  const periodType = getPeriodType(selectedPeriod);

  switch (periodType) {
    case 'lastDay':
      return { hours: formatHourMinuteSecond(items[0].date) };
    case 'last3Days':
      return { hours: formatHourMinuteSecond(items[0].date), date: formatDayMonthYear(items[0].date) };
    case 'lastWeek':
      return { hours: formatHourMinuteSecond(items[0].date), date: formatDayMonthYear(items[0].date) };
    case 'lastMonth':
      return { date: formatDayMonthYear(items[0].date) };
    case 'last6Months':
      return { date: formatDayMonthYear(items[0].date) };
    case 'lastYear':
      return { date: formatDayMonthYear(items[0].date) };
    default:
      return { hours: formatHourMinuteSecond(items[0].date) };
  }
};

export const mapPeriodTypeToInteractiveBrokerPeriod = (period: TimePeriodType) => {
  switch (period) {
    case TimePeriodType.LAST_DAY:
      return InteractiveBrokerPeriod.LAST_DAY;
    case TimePeriodType.LAST_3_DAYS:
      return InteractiveBrokerPeriod.LAST_3_DAYS;
    case TimePeriodType.LAST_WEEK:
      return InteractiveBrokerPeriod.LAST_WEEK;
    case TimePeriodType.LAST_MONTH:
      return InteractiveBrokerPeriod.LAST_MONTH;
    case TimePeriodType.LAST_6_MONTHS:
      return InteractiveBrokerPeriod.LAST_6_MONTHS;
    case TimePeriodType.LAST_YEAR:
      return InteractiveBrokerPeriod.LAST_YEAR;
  }
};

export const pointerLabelComponent =
  <T,>(selectedPeriod: T, getPeriodType: (period: T) => string) =>
  (items: { date: Date; value: number }[]) => {
    const dateToUse = getDateToUse(selectedPeriod, items, getPeriodType);

    return (
      <View className="w-full justify-center rounded-md border border-secondary-500 bg-tertiary-500 p-2">
        {dateToUse.date && <Text className="text-center text-white">{dateToUse.date}</Text>}
        {dateToUse.hours && <Text className="text-center text-white">{dateToUse.hours}</Text>}
      </View>
    );
  };

export const getHistoricalPricesFromStockPeriod = (
  stockPeriodData: GetStocksInfoByPeriodResponse | undefined,
  selectedPeriod: TimePeriodType,
  action: Action | undefined
): HistoricalData | undefined => {
  if (stockPeriodData?.stockPeriod) {
    const period = stockPeriodData.stockPeriod;
    return {
      type: selectedPeriod,
      maxPrice: period.highestPriceInPeriod,
      minPrice: period.lowestPriceInPeriod,
      openPrice: period.openingPriceOfPeriod,
      closePrice: period.closingPriceInPeriod,
      volumeInPeriod: period.volumeInPeriod,
      values: period.graph.map(candle => ({
        timestamp: Math.floor(new Date(candle.timestamp).getTime() / 1000),
        price: candle.closingPrice
      }))
    };
  }
  return action?.historicalPrices.find(price => price.type === selectedPeriod);
};
