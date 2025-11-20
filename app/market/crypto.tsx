import background from '@/assets/images/background-2.png';
import DownArrowIcon from '@/assets/svg/down-arrow.svg';
import UpArrowIcon from '@/assets/svg/up-arrow.svg';
import { InvestmentOptions } from '@/components/business/Market/InvestmentOptions';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { RelativePathString } from 'expo-router';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CryptoScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);

  const options = useMemo(
    () => [
      {
        key: 'buy',
        title: tActions('buy'),
        subtitle: tMarket('buyCryptoDescription'),
        Icon: UpArrowIcon,
        iconSize: 20,
        color: ComponentColors.secondary[500],
        onPress: () => {
          router.push(Screens.BUY_CRYPTO_AVAILABLE as RelativePathString);
        }
      },
      {
        key: 'sell',
        title: tActions('sell'),
        subtitle: tMarket('sellCryptoDescription'),
        Icon: DownArrowIcon,
        iconSize: 20,
        color: ComponentColors.secondary[500],
        onPress: () => {
          router.push(Screens.SELL_CRYPTO_AVAILABLE as RelativePathString);
        }
      }
    ],
    [tActions, tMarket]
  );

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('marketTitle')} />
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
