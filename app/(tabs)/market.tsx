import homeBackground from '@/assets/images/background-1.png';
import CryptoIcon from '@/assets/svg/crypto.svg';
import P2PIcon from '@/assets/svg/p2p.svg';
import RealEstateIcon from '@/assets/svg/real-estate.svg';
import StocksIcon from '@/assets/svg/stocks.svg';
import { InvestmentOptions } from '@/components/business/Market/InvestmentOptions';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground } from 'react-native';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MarketScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const router = useRouter();
  const options = useMemo(
    () => [
      {
        key: 'equities',
        title: tMarket('equitiesTitle'),
        subtitle: tMarket('equitiesSubtitle'),
        onPress: () => router.push(Screens.MARKET_EQUITIES),
        Icon: StocksIcon
      },
      {
        key: 'real_estate',
        title: tMarket('realEstateTitle'),
        subtitle: tMarket('realEstateSubtitle'),
        onPress: () => router.push(Screens.MARKET_REAL_ESTATE),
        Icon: RealEstateIcon
      },
      {
        key: 'crypto',
        title: tMarket('cryptoTitle'),
        subtitle: tMarket('cryptoSubtitle'),
        onPress: () => router.push(Screens.MARKET_CRYPTO),
        Icon: CryptoIcon
      },
      {
        key: 'p2p',
        title: tMarket('p2pTitle'),
        subtitle: tMarket('p2pSubtitle'),
        onPress: () => router.push(Screens.MARKET_P2P),
        Icon: P2PIcon
      }
    ],
    [router, tMarket]
  );

  return (
    <View className="bg-cod-gray flex-1">
      <ImageBackground
        source={homeBackground}
        className="absolute inset-0"
        resizeMode="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('title')} buildDefaultLeading={false} />
        <SafeAreaScrollView
          contentContainerClassName="pb-6"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        >
          <View className="mt-2" />
          <InvestmentOptions options={options} />
        </SafeAreaScrollView>
      </SafeAreaView>
    </View>
  );
}
