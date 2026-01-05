import HourglassIcon from '@/assets/svg/hourglass.svg';
import { ComponentColors } from '@/constants/Colors';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export const TransactionDetailsPending: React.FC = () => {
  const { t } = useTranslation(TRANSLATIONS_NAMESPACES.TRANSACTIONS);

  return (
    <View className="mx-4 mt-4 flex-row items-center rounded-xl bg-yellow-900/30 p-4">
      <HourglassIcon width={24} height={24} color={ComponentColors.yellow[400]} />
      <Text className="ml-3 flex-1 text-sm text-yellow-400">{t('transactionPendingMessage')}</Text>
    </View>
  );
};

