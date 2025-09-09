import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';

export default function PortfolioScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <SafeAreaView className="bg-main-background flex-1">
      <SafeAreaScrollView contentContainerClassName="pb-6 px-5 pt-5 space-y-4">
        <Text>{tCommon('portfolioScreen')}</Text>
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
