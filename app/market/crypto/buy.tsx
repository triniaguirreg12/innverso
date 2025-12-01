import background from '@/assets/images/background-2.png';
import CryptoListItem from '@/components/business/Market/CryptoListItem';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { Screens } from '@/constants/screens';
import { TAB_BAR_HEIGHT } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useAvailableCryptos } from '@/lib/api/crypto';
import { AvailableCrypto } from '@/lib/types/crypto';
import { RelativePathString } from 'expo-router';
import { router } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyCryptoScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);
  const { data, isLoading } = useAvailableCryptos();

  const handleCryptoPress = (crypto: AvailableCrypto) => {
    router.push({
      pathname: Screens.CRYPTO_DEPOSIT_QUOTE as RelativePathString,
      params: {
        symbol: crypto.symbol,
        name: crypto.name,
        id: crypto.id.toString()
      }
    });
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tActions('buy')} />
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
          ) : data?.cryptos && data.cryptos.length > 0 ? (
            <View>
              {data.cryptos.map(crypto => (
                <CryptoListItem key={crypto.id} crypto={crypto} onPress={handleCryptoPress} />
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

