import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { TransactionStatus, TransactionType } from '@/lib/types/transactions';
import { getTransactionTypeLabel, isPositiveTransaction } from '@/utils/transactions';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

interface TransactionDetailsAmountProps {
  amount: number;
  currencyType: string;
  type: TransactionType;
  status: TransactionStatus;
}

export const TransactionDetailsAmount: React.FC<TransactionDetailsAmountProps> = ({
  amount,
  currencyType,
  type,
  status
}) => {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);

  const isPositive = isPositiveTransaction(type);
  const sign = isPositive ? '+' : '-';
  const currencySymbol = currencyType === 'USD' || currencyType === 'USDs' ? '$' : currencyType;

  const formattedAmount = Math.abs(amount).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const typeLabel = getTransactionTypeLabel(type, t);

  const getAmountColor = (): string => {
    if (status === 'failed' || status === 'cancelled') {
      return 'text-neutral-400';
    }
    return isPositive ? 'text-green-500' : 'text-white';
  };

  return (
    <View className="items-center py-6">
      <Text className={`text-4xl font-bold ${getAmountColor()}`}>
        {sign} {currencySymbol} {formattedAmount}
      </Text>
      <Text className="mt-2 text-base text-neutral-400">{typeLabel}</Text>
    </View>
  );
};

