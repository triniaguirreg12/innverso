import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { TransactionStatus } from '@/lib/types/transactions';
import { getStatusColor, getStatusLabel } from '@/utils/transactions';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

interface TransactionStatusTagProps {
  status: TransactionStatus;
}

export const TransactionStatusTag: React.FC<TransactionStatusTagProps> = ({ status }) => {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);
  const { backgroundColor, textColor, borderColor } = getStatusColor(status);
  const label = getStatusLabel(status, t);

  return (
    <View className={`rounded-full border px-2 py-0.5 ${backgroundColor} ${borderColor}`}>
      <Text className={`text-xs font-medium ${textColor}`}>{label}</Text>
    </View>
  );
};

