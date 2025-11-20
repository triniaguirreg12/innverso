import background from '@/assets/images/background-1.png';
import CryptoIcon from '@/assets/svg/crypto.svg';
import P2PIcon from '@/assets/svg/p2p.svg';
import RealEstateIcon from '@/assets/svg/real-estate.svg';
import StocksIcon from '@/assets/svg/stocks.svg';
import { InvestmentOptions } from '@/components/business/Market/InvestmentOptions';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCountryCode } from '@/lib/store';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MarketScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const router = useRouter();
  const countryCode = useCountryCode();
  const options = useMemo(
    () => {
      const allowedCryptoCountries = ['CL', 'PE', 'AR'];
      const shouldShowCrypto = countryCode && allowedCryptoCountries.includes(countryCode);
      const allOptions = [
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
      ];
      return shouldShowCrypto ? allOptions : allOptions.filter(option => option.key !== 'crypto');
    },
    [router, tMarket, countryCode]
  );

  return (
    <BackgroundWrapper background={background}>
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
    </BackgroundWrapper>
  );
}
