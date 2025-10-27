import { Text, View } from 'react-native';

import ProfitTag from '../../../common/ProfitTag/ProfitTag';
import { FULL_ACTIONS } from '../../ActionDetails/constants';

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
  // TODO: get the icon from the transaction
  const Icon = FULL_ACTIONS.find(action => action.ticker === transaction.ticker)?.icon;
  return (
    <View className="flex-row items-center justify-center gap-x-3 py-3">
      <View className="ml-1 flex-col">{Icon ? <Icon height={24} width={24} /> : null}</View>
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
