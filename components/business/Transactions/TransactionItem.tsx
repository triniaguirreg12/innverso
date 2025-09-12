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
    <View className="flex-row items-center gap-x-3 py-3">
      <View className="h-7 w-7 rounded-full bg-neutral-300" />
      <View className="flex-1">
        <Text className="text-base font-semibold text-neutral-900">{transaction.title}</Text>
        <Text className="text-xs text-neutral-500">{transaction.ticker}</Text>
      </View>
      <View className="items-center justify-center">
        <Text className="text-base font-semibold text-neutral-900">{transaction.amount}</Text>
        <ProfitTag profit={transaction.change} outlined={true} />
      </View>
    </View>
  );
}
