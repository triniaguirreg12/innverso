import background from '@/assets/images/background-2.png';
import PortfolioMain from '@/components/business/PortfolioMain';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PortfolioScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1">
        <PrimaryAppBar title={tCommon('portfolio')} buildDefaultLeading={false} />
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-5 space-y-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        >
          <PortfolioMain />
        </SafeAreaScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
