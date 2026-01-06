import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Transaction } from '@/lib/types/transactions';
import {
  formatTransactionAmount,
  getTransactionTypeLabel,
  isPositiveTransaction
} from '@/utils/transactions';
import { useRouter } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, TouchableOpacity, View } from 'react-native';
import { TransactionAvatar } from '../../Transactions/TransactionAvatar';
import { TransactionStatusTag } from '../../Transactions/TransactionStatusTag';

interface DashboardTransactionItemProps {
  transaction: Transaction;
}

export const DashboardTransactionItem: React.FC<DashboardTransactionItemProps> = ({
  transaction
}) => {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);
  const router = useRouter();

  const handlePress = () => {
    router.push({
      pathname: '/transactions/[id]',
      params: { id: transaction.id.toString(), transaction: JSON.stringify(transaction) }
    });
  };

  const getDescription = (): string => {
    if (transaction.type === 'incoming_transfer' && transaction.participant) {
      const { first_name, last_name } = transaction.participant;
      return `${first_name || ''} ${last_name || ''}`.trim() || t('transactionTypeIncomingTransfer');
    }

    if (transaction.type === 'outgoing_transfer' && transaction.participant) {
      const { first_name, last_name } = transaction.participant;
      return `${first_name || ''} ${last_name || ''}`.trim() || t('transactionTypeOutgoingTransfer');
    }

    if ((transaction.type === 'buy_stock' || transaction.type === 'sell_stock') && transaction.stock_order) {
      return transaction.stock_order.stock_name;
    }

    return getTransactionTypeLabel(transaction.type, t);
  };

  const amountToShow =
    transaction.type === 'deposit' || transaction.type === 'withdrawal'
      ? transaction.amount - transaction.fee
      : transaction.amount;

  const isPositive = isPositiveTransaction(transaction.type);

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      className="flex-row items-center py-3"
    >
      <TransactionAvatar type={transaction.type} size={40} />

      <View className="ml-3 flex-1">
        <Text className="text-base font-medium text-white" numberOfLines={1}>
          {getDescription()}
        </Text>
        <Text className="mt-0.5 text-xs text-neutral-400">{transaction.currency_type}</Text>
      </View>

      <View className="items-end">
        <Text
          className={`text-base font-semibold ${
            isPositive && transaction.status !== 'failed' ? 'text-green-500' : 'text-white'
          }`}
        >
          {formatTransactionAmount(
            amountToShow,
            transaction.currency_type,
            transaction.type,
            transaction.type === 'incoming_transfer'
          )}
        </Text>
        <View className="mt-1">
          <TransactionStatusTag status={transaction.status} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

