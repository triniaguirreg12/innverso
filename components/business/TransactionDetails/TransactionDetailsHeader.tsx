import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { TransactionStatus } from '@/lib/types/transactions';
import { getStatusColor, getStatusLabel } from '@/utils/transactions';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

interface TransactionDetailsHeaderProps {
  createdAt: string;
  status: TransactionStatus;
}

export const TransactionDetailsHeader: React.FC<TransactionDetailsHeaderProps> = ({
  createdAt,
  status
}) => {
  const { t, i18n } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);
  const { backgroundColor, textColor, borderColor } = getStatusColor(status);
  const statusLabel = getStatusLabel(status, t);

  const formatDateTime = (dateString: string): string => {
    const date = new Date(dateString);
    const locale = i18n.language;

    const day = date.getDate();
    const month = new Intl.DateTimeFormat(locale, { month: 'long' }).format(date);
    const time = new Intl.DateTimeFormat(locale, {
      hour: '2-digit',
      minute: '2-digit',
      hour12: locale === 'en'
    }).format(date);

    if (locale === 'es') {
      return `${day} de ${month}, ${time} hs`;
    }

    const getDaySuffix = (d: number): string => {
      if (d > 3 && d < 21) return 'th';
      switch (d % 10) {
        case 1:
          return 'st';
        case 2:
          return 'nd';
        case 3:
          return 'rd';
        default:
          return 'th';
      }
    };

    return `${month} ${day}${getDaySuffix(day)}, ${time}`;
  };

  return (
    <View className="flex-row items-start justify-between px-4 pt-5">
      <Text className="text-sm text-neutral-400">{formatDateTime(createdAt)}</Text>
      <View className={`rounded-full border px-2 py-0.5 ${backgroundColor} ${borderColor}`}>
        <Text className={`text-xs font-medium ${textColor}`}>{statusLabel}</Text>
      </View>
    </View>
  );
};

