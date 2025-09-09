import { InvestmentOptions } from '@/components/Market/InvestmentOptions';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import BankIcon from '@/assets/svg/bank-icon.svg';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';

export default function MarketScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const options = useMemo(
    () => [
      {
        key: 'equities',
        title: tMarket('equitiesTitle'),
        subtitle: tMarket('equitiesSubtitle'),
        onPress: () => {},
        Icon: BankIcon
      },
      {
        key: 'real_estate',
        title: tMarket('realEstateTitle'),
        subtitle: tMarket('realEstateSubtitle'),
        onPress: () => {},
        Icon: BankIcon
      },
      {
        key: 'crypto',
        title: tMarket('cryptoTitle'),
        subtitle: tMarket('cryptoSubtitle'),
        onPress: () => {},
        Icon: BankIcon
      },
      {
        key: 'p2p',
        title: tMarket('p2pTitle'),
        subtitle: tMarket('p2pSubtitle'),
        onPress: () => {},
        Icon: BankIcon
      }
    ],
    [tMarket]
  );

  return (
    <SafeAreaView className="bg-main-background flex-1">
      <PrimaryAppBar title={tMarket('title')} />
      <SafeAreaScrollView contentContainerClassName="pb-6">
        <View className="mt-2" />
        <InvestmentOptions options={options} />
      </SafeAreaScrollView>
    </SafeAreaView>
  );
}
