import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';

export default function PortfolioScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <SafeAreaView className="bg-main-background flex-1">
      <SafeAreaScrollView
        contentContainerClassName="px-5 pt-5 space-y-4"
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
      >
        <Text>{tCommon('portfolioScreen')}</Text>
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
