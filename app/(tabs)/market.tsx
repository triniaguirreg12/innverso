import BankIcon from '@/assets/svg/bank-icon.svg';
import { InvestmentOptions } from '@/components/Market/InvestmentOptions';
import RealEstateList from '@/components/Market/RealEstateList';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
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
        Icon: BankIcon
      },
      {
        key: 'real_estate',
        title: tMarket('realEstateTitle'),
        subtitle: tMarket('realEstateSubtitle'),
        onPress: () => router.push(Screens.MARKET_REAL_ESTATE),
        Icon: BankIcon
      },
      {
        key: 'crypto',
        title: tMarket('cryptoTitle'),
        subtitle: tMarket('cryptoSubtitle'),
        onPress: () => router.push(Screens.MARKET_CRYPTO),
        Icon: BankIcon
      },
      {
        key: 'p2p',
        title: tMarket('p2pTitle'),
        subtitle: tMarket('p2pSubtitle'),
        onPress: () => router.push(Screens.MARKET_P2P),
        Icon: BankIcon
      }
    ],
    [router, tMarket]
  );

  return (
    <SafeAreaView className="flex-1 bg-main-background">
      <PrimaryAppBar title={tMarket('title')} />
      <SafeAreaScrollView
        contentContainerClassName="pb-6"
        contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
      >
        <View className="mt-2" />
        <InvestmentOptions options={options} />
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
