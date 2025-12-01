import background from '@/assets/images/background-2.png';
import CryptoBalanceListItem from '@/components/business/Market/CryptoBalanceListItem';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { Screens } from '@/constants/screens';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCryptoBalances } from '@/lib/api/crypto';
import { CryptoBalance } from '@/lib/types/crypto';
import { RelativePathString } from 'expo-router';
import { router } from 'expo-router';
import { Toast } from 'toastify-react-native';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SellCryptoScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);
  const { data, isLoading } = useCryptoBalances();

  const handleCryptoPress = (crypto: CryptoBalance) => {
    if (crypto.balance <= 0) {
      Toast.error(tMarket('insufficientBalance'));
      return;
    }

    router.push({
      pathname: Screens.CRYPTO_WITHDRAWAL_QUOTE as RelativePathString,
      params: {
        symbol: crypto.symbol,
        name: crypto.name,
        decimals: crypto.decimals.toString()
      }
    });
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tActions('sell')} />
        <SafeAreaScrollView
          contentContainerClassName="pb-6 px-5 pt-4"
          contentContainerStyle={{ paddingBottom: TAB_BAR_HEIGHT }}
        >
          <View className="mb-4">
            <Text className="text-xl font-medium text-primary-50">{tMarket('cryptoTitle')}</Text>
          </View>

          {isLoading ? (
            <View className="flex-1 items-center justify-center py-8">
              <ActivityIndicator size="large" color="#D4AF36" />
            </View>
          ) : data?.balances && data.balances.length > 0 ? (
            <View>
              {data.balances.map((crypto, index) => (
                <CryptoBalanceListItem key={`${crypto.symbol}-${index}`} crypto={crypto} onPress={handleCryptoPress} />
              ))}
            </View>
          ) : (
            <View className="flex-1 items-center justify-center py-8">
              <Text className="text-base text-primary-50">No cryptocurrencies available</Text>
            </View>
          )}
        </SafeAreaScrollView>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

