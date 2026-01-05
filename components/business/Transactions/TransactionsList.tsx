import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Transaction } from '@/lib/types/transactions';
import { formatTransactionDate, groupTransactionsByDate } from '@/utils/transactions';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';
import { TransactionListItem } from './TransactionListItem';

interface TransactionsListProps {
  transactions: Transaction[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  onLoadMore: () => void;
}

interface TransactionGroup {
  dateKey: string;
  dateLabel: string;
  transactions: Transaction[];
}

export const TransactionsList: React.FC<TransactionsListProps> = ({
  transactions,
  isLoading,
  isLoadingMore,
  hasMore,
  onLoadMore
}) => {
  const { t, i18n } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);

  const groupedTransactions = useMemo((): TransactionGroup[] => {
    const grouped = groupTransactionsByDate(transactions);
    const groups: TransactionGroup[] = [];

    grouped.forEach((txs, dateKey) => {
      groups.push({
        dateKey,
        dateLabel: formatTransactionDate(dateKey, i18n.language),
        transactions: txs
      });
    });

    return groups;
  }, [transactions, i18n.language]);

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center py-20">
        <ActivityIndicator size="large" color="#D4AF37" />
      </View>
    );
  }

  if (transactions.length === 0) {
    return (
      <View className="flex-1 items-center justify-center py-20">
        <Text className="text-base text-neutral-400">{t('noTransactions')}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 px-5">
      {groupedTransactions.map((group) => (
        <View key={group.dateKey} className="mb-5">
          <Text className="mb-2 text-base font-medium text-neutral-400">{group.dateLabel}</Text>
          <View className="rounded-3xl border border-white bg-black px-5 py-2">
            {group.transactions.map((transaction, index) => (
              <View key={transaction.id}>
                {index > 0 && <View className="h-px bg-separator" />}
                <TransactionListItem transaction={transaction} />
              </View>
            ))}
          </View>
        </View>
      ))}

      {isLoadingMore && (
        <View className="py-4">
          <ActivityIndicator size="small" color="#D4AF37" />
        </View>
      )}

      {!hasMore && transactions.length > 0 && (
        <View className="items-center py-4">
          <Text className="text-sm text-neutral-400">{t('transactionsFooter')}</Text>
        </View>
      )}
    </View>
  );
};

