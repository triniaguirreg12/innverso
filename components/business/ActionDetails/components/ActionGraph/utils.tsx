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
  // eslint-disable-next-line react/display-name
  (selectedPeriod: TimePeriodType) => (items: { date: Date; value: number }[]) => {
    const dateToUse = getDateToUse(selectedPeriod, items);

    return (
      <View className="w-full justify-center rounded-md border border-secondary-500 bg-tertiary-500 p-2">
        {dateToUse.date && <Text className="text-center text-white">{dateToUse.date}</Text>}
        {dateToUse.hours && <Text className="text-center text-white">{dateToUse.hours}</Text>}
      </View>
    );
  };
