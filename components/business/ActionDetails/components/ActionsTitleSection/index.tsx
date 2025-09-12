import ProfitTag from '@/components/common/ProfitTag';
import { formatUsdValue } from '@/utils/format';
import { Text, View } from 'react-native';

import { Action } from '../../types';

export default function ActionsTitleSection({ action }: { action: Action }) {
  return (
    <View className="mb-4 flex-col items-start justify-between">
      <Text className="mb-2 text-2xl font-medium text-neutral-900">
        {action.name} - {action.ticker}
      </Text>
      <View className="flex-row items-center justify-start">
        <Text className="text-md font-medium">{formatUsdValue(action.lastPrice)}</Text>
        <ProfitTag profit={action.lastYieldPercentage} className="ml-2 px-2 py-1" rounded />
      </View>
    </View>
  );
}
