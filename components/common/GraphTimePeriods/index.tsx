import { Text, TouchableOpacity, View } from 'react-native';
import cn from 'classnames';

export interface GraphTimePeriodsProps<T> {
  selectedPeriod: T;
  setSelectedPeriod: (period: T) => void;
  timePeriods: { id: string; label: string; type: T }[];
  compact?: boolean;
  className?: string;
}

export default function GraphTimePeriods<T>({
  selectedPeriod,
  setSelectedPeriod,
  timePeriods,
  compact = false,
  className = ''
}: GraphTimePeriodsProps<T>) {
  return (
    <View className={cn('mb-8 flex-row items-center justify-center gap-x-2 rounded-full bg-primary-500/20 px-2 py-1', compact ? 'self-center' : 'w-full', className)}>
      {timePeriods.map(period => (
        <TouchableOpacity
          key={period.id}
          activeOpacity={1}
          onPress={() => setSelectedPeriod(period.type)}
          className={`rounded-full px-6 py-2 ${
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
