import { Text, View } from 'react-native';

import ProfitTag from '../../common/ProfitTag';

export default function TransactionItem({
  transaction
}: {
  transaction: {
    title: string;
    ticker: string;
    amount: string;
    change: number;
    up: boolean;
  };
}) {
  return (
    <View className="flex-row items-center justify-center gap-x-3 py-3">
      <View className="ml-1 flex-col">
        <View className="h-7 w-7 rounded-full bg-neutral-100" />
      </View>
      <View className="flex-1 flex-col">
        <View className="mb-1 flex-row items-center justify-between">
          <Text className="text-base font-medium text-white">{transaction.title}</Text>
          <Text className="mr-1 text-base font-semibold text-white">{transaction.amount}</Text>
        </View>
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-neutral-300">{transaction.ticker}</Text>
          <ProfitTag profit={transaction.change} outlined={true} className="pr-0" />
        </View>
      </View>
    </View>
  );
}
