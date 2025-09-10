import BankIcon from '@/assets/svg/bank-icon.svg';
import { InvestmentOptions } from '@/components/business/Market/InvestmentOptions';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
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
        onPress: () => router.push('/screens/market/equities'),
        Icon: BankIcon
      },
      {
        key: 'real_estate',
        title: tMarket('realEstateTitle'),
        subtitle: tMarket('realEstateSubtitle'),
        onPress: () => router.push('/screens/market/real-estate'),
        Icon: BankIcon
      },
      {
        key: 'crypto',
        title: tMarket('cryptoTitle'),
        subtitle: tMarket('cryptoSubtitle'),
        onPress: () => router.push('/screens/market/crypto'),
        Icon: BankIcon
      },
      {
        key: 'p2p',
        title: tMarket('p2pTitle'),
        subtitle: tMarket('p2pSubtitle'),
        onPress: () => router.push('/screens/market/p2p'),
        Icon: BankIcon
      }
    ],
    [router, tMarket]
  );

  return (
    <SafeAreaView className="flex-1 bg-main-background">
      <PrimaryAppBar title={tMarket('title')} />
      <SafeAreaScrollView contentContainerClassName="pb-6">
        <View className="mt-2" />
        <InvestmentOptions options={options} />
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
