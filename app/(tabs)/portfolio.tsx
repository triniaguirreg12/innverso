import background from '@/assets/images/background-2.png';
import PortfolioMain from '@/components/business/PortfolioMain';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { ImageBackground } from 'expo-image';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PortfolioScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  return (
    <View className="bg-cod-gray flex-1">
      <ImageBackground
        source={background}
        className="absolute inset-0"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1">
        <PrimaryAppBar title={tCommon('portfolio')} buildDefaultLeading={false} />
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-5 space-y-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        >
          <PortfolioMain />
        </SafeAreaScrollView>
      </SafeAreaView>
    </View>
  );
}
