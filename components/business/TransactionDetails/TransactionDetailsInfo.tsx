import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { TransactionStatus, TransactionType } from '@/lib/types/transactions';
import { isPositiveTransaction } from '@/utils/transactions';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

interface TransactionDetailsInfoProps {
  id: number;
  amount: number;
  fee: number;
  currencyType: string;
  status: TransactionStatus;
  type: TransactionType;
  bankName?: string;
}

export const TransactionDetailsInfo: React.FC<TransactionDetailsInfoProps> = ({
  id,
  amount,
  fee,
  currencyType,
  status,
  type,
  bankName
}) => {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);

  const currencySymbol = currencyType === 'USD' || currencyType === 'USDs' ? '$' : currencyType;

  const formatAmount = (value: number): string => {
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const total = amount + fee;
  const isPositive = isPositiveTransaction(type);
  const showFee = fee > 0;
  const showTotal = showFee;

  const InfoRow = ({
    label,
    value,
    highlight = false
  }: {
    label: string;
    value: string;
    highlight?: boolean;
  }) => (
    <View className="flex-row items-start justify-between py-2">
      <Text className="shrink-0 text-base text-neutral-400">{label}</Text>
      <Text
        className={`ml-2 shrink text-right text-base font-semibold ${highlight ? 'text-green-500' : 'text-white'}`}
      >
        {value}
      </Text>
    </View>
  );

  return (
    <View className="px-4">
      <InfoRow
        label={t('amount')}
        value={`${currencySymbol} ${formatAmount(amount)}`}
        highlight={isPositive && status !== 'failed'}
      />

      <InfoRow
        label={t('commission')}
        value={showFee ? `${currencySymbol} ${formatAmount(fee)}` : t('free')}
      />

      {showTotal && (
        <InfoRow label={t('totalAmount')} value={`${currencySymbol} ${formatAmount(total)}`} />
      )}

      <View className="my-2 h-px bg-separator" />

      <InfoRow label={t('transactionId')} value={id.toString()} />

      {bankName && <InfoRow label={t('bankName')} value={bankName} />}
    </View>
  );
};

