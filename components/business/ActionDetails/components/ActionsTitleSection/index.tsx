import ProfitTag from '@/components/common/ProfitTag';
import { Action, HistoricalDataValue } from '@/lib/types/actions';
import { formatUsdValue } from '@/utils/format';
import { Text, View } from 'react-native';

export default function ActionsTitleSection({
  action,
  historicalSelectedDataValue,
  percentage,
  difference
}: {
  action: Action;
  historicalSelectedDataValue: HistoricalDataValue | null;
  percentage: number;
  difference: number;
}) {
  const Icon = action?.icon;
  return (
    <View className="mb-4 flex-col items-start justify-between">
      <View className="mb-2 flex-row items-center justify-center">
        <Icon height={24} width={24} />
        <Text className="ml-2 text-2xl font-medium text-white">
          {action.name} - {action.ticker}
        </Text>
      </View>

      <View className="flex-row items-center justify-start">
        <Text className="mr-2 text-xl font-medium text-white">
          {historicalSelectedDataValue !== null
            ? formatUsdValue(historicalSelectedDataValue.price)
            : formatUsdValue(action.lastPrice)}
        </Text>
        <ProfitTag profit={percentage} className="ml-2 px-2 py-1" rounded />
      </View>
    </View>
  );
}
