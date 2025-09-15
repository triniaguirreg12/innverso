import { formatHourMinuteSecond } from '@/utils/format';
import { formatDayMonthYear } from '@/utils/format';
import { Text, View } from 'react-native';

import { TimePeriodType } from '../../constants';

export const getDateToUse = (selectedPeriod: TimePeriodType, items: { date: Date; value: number }[]) => {
  switch (selectedPeriod) {
    case TimePeriodType.LAST_DAY:
      return { hours: formatHourMinuteSecond(items[0].date) };
    case TimePeriodType.LAST_3_DAYS:
      return { hours: formatHourMinuteSecond(items[0].date), date: formatDayMonthYear(items[0].date) };
    case TimePeriodType.LAST_WEEK:
      return { hours: formatHourMinuteSecond(items[0].date), date: formatDayMonthYear(items[0].date) };
    case TimePeriodType.LAST_MONTH:
      return { date: formatDayMonthYear(items[0].date) };
    case TimePeriodType.LAST_6_MONTHS:
      return { date: formatDayMonthYear(items[0].date) };
    case TimePeriodType.LAST_YEAR:
      return { date: formatDayMonthYear(items[0].date) };
  }
};

export const pointerLabelComponent =
  (selectedPeriod: TimePeriodType) => (items: { date: Date; value: number }[]) => {
    const dateToUse = getDateToUse(selectedPeriod, items);

    return (
      <View className="w-full justify-center bg-main-background p-2">
        {dateToUse.date && <Text className="text-center text-black">{dateToUse.date}</Text>}
        {dateToUse.hours && <Text className="text-center text-black">{dateToUse.hours}</Text>}
      </View>
    );
  };
