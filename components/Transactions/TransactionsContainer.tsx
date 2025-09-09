import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTransactions } from '@/lib/api/transactions/useTransactions';
import type { TransactionListItem } from '@/lib/types/transactions';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import TransactionItem from './TransactionItem';

export default function TransactionsContainer() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  const { data } = useTransactions();

  return (
    <View className="border-main-background rounded-2xl border bg-white p-4">
      <Text className="text-lg font-semibold text-neutral-900">{tDashboard('transactions')}</Text>
      <Text className="mt-2 text-xs text-neutral-500">
        {tDashboard('date', {
          date: '2025-01-01'
        })}
      </Text>

      {(data?.data ?? []).map((transaction: TransactionListItem, i: number) => (
        <TransactionItem transaction={transaction} key={i} />
      ))}
    </View>
  );
}
