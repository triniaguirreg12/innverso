import background from '@/assets/images/background-1.png';
import CryptoDetails from '@/components/business/CryptoDetails';
import PrimaryAppBar from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CryptoDetailScreen() {
  const [scrollable, setScrollable] = useState(true);

  const { id } = useLocalSearchParams();
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);

  return (
    <View className="flex-1 bg-cod-gray">
      <ImageBackground
        source={background}
        className="absolute inset-0"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1">
        <PrimaryAppBar title={tMarket('cryptoTitle')} />
        <SafeAreaScrollView
          contentContainerClassName="px-5 pt-5 space-y-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
          scrollable={scrollable}
        >
          <CryptoDetails id={id as string} setScrollable={setScrollable} />
        </SafeAreaScrollView>
      </SafeAreaView>
    </View>
  );
}
