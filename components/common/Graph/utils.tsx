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
