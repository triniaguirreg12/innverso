import PortfolioMain from '@/components/business/PortfolioMain';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PortfolioScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <SafeAreaView className="flex-1 bg-main-background">
      <PrimaryAppBar title={tCommon('portfolio')} />
      <SafeAreaScrollView contentContainerClassName="pb-6 px-5 pt-5 space-y-4">
        <PortfolioMain />
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
