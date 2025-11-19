import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTransactions } from '@/lib/api/transactions/useTransactions';
import type { TransactionListItem } from '@/lib/types/transactions';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import TransactionItem from './TransactionItem';

export default function TransactionsContainer() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  const { data } = useTransactions();

  const transactions = (data?.transactions ?? []) as TransactionListItem[];

  if (transactions.length === 0) return null;

  return (
    <View className="rounded-3xl border border-white bg-black">
      <View className="px-5 py-4">
        <Text className="text-lg font-semibold text-white">{tDashboard('transactions')}</Text>
      </View>

      <View className="h-px w-full bg-separator" />

      <View className="px-5 py-2">
        {transactions.map((transaction, i) => (
          <TransactionItem transaction={transaction} key={i} />
        ))}
      </View>
    </View>
  );
}
