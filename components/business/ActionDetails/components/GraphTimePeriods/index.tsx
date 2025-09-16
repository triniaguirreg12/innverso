import { Text, TouchableOpacity, View } from 'react-native';

import { TimePeriodType } from '../../constants';

export interface GraphTimePeriodsProps {
  selectedPeriod: TimePeriodType;
  setSelectedPeriod: (period: TimePeriodType) => void;
  timePeriods: { id: string; label: string; type: TimePeriodType }[];
}

export default function GraphTimePeriods({
  selectedPeriod,
  setSelectedPeriod,
  timePeriods
}: GraphTimePeriodsProps) {
  return (
    <View className="mb-8 w-full flex-row items-center justify-between rounded-full bg-primary-500/20 px-2 py-1">
      {timePeriods.map(period => (
        <TouchableOpacity
          key={period.id}
          activeOpacity={1}
          onPress={() => setSelectedPeriod(period.type)}
          className={`rounded-full px-4 py-2 ${
            selectedPeriod === period.type ? 'bg-primary-700' : 'bg-transparent'
          }`}
        >
          <Text
            className={`text-sm font-medium ${selectedPeriod === period.type ? 'text-white' : 'text-primary-50/50'}`}
          >
            {period.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}
