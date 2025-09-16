import ProfitTag from '@/components/common/ProfitTag';
import { formatUsdValue } from '@/utils/format';
import { Text, View } from 'react-native';

import { Action, HistoricalDataValue } from '../../types';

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
  return (
    <View className="mb-4 flex-col items-start justify-between">
      <Text className="mb-2 text-2xl font-medium text-white">
        {action.name} - {action.ticker}
      </Text>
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
