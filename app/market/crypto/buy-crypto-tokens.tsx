import background from '@/assets/images/background-3.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { CurrencyInput } from '@/components/common/CurrencyInput';
import InformationList from '@/components/common/InformationLine/InformationList';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { cardShadow, translucentShadowColor } from '@/constants/Colors';
import { CRYPTO_INFORMATION_LINES } from '@/constants/crypto';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCurrentBalance } from '@/lib/store';
import { getCryptoInformationLines } from '@/utils/crypto';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyCryptoTokensScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, symbol, lastPrice } = useLocalSearchParams();
  const [usdAmount, setUsdAmount] = useState(0.0);

  const parsedLastPrice = useMemo(() => {
    return lastPrice ? Number(lastPrice) : 0;
  }, [lastPrice]);

  const handleAmountChange = useCallback((newAmount: number) => {
    setUsdAmount(newAmount);
  }, []);

  const equivalentQuantity = useMemo(() => {
    return parsedLastPrice > 0 ? usdAmount / parsedLastPrice : 0;
  }, [usdAmount, parsedLastPrice]);

  const handleCalculateFeeOnPress = useCallback(() => {
    router.push({
      pathname: Screens.BUY_CRYPTO_TOKENS_CONFIRMATION,
      params: {
        id: id,
        name: name,
        symbol: symbol,
        quantity: equivalentQuantity,
        totalValue: usdAmount,
        lastPrice: parsedLastPrice
      }
    });
  }, [id, name, symbol, equivalentQuantity, usdAmount]);

  const cryptoInformationLines = useMemo(() => {
    return getCryptoInformationLines(
      id as string,
      name as string,
      symbol as string,
      parsedLastPrice,
      tMarket,
      usdAmount,
      equivalentQuantity,
      CRYPTO_INFORMATION_LINES
    );
  }, [id, name, symbol, parsedLastPrice, tMarket, usdAmount, equivalentQuantity]);

  const currentBalance = useCurrentBalance();

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tMarket('buyCrypto')} />
            <SafeAreaScrollView contentContainerClassName="gap-y-5" className="flex-1 flex-col px-7 pt-4">
              <Text className="text-center text-xl font-medium text-primary-50">
                {tMarket('buySymbol', { symbol: symbol })}
              </Text>
              <View className="items-center">
                <CurrencyInput
                  value={usdAmount}
                  onChangeValue={handleAmountChange}
                  placeholder="0.00"
                  currency="USD"
                  minValue={0}
                />
              </View>
              <View
                className="mb-2 w-full flex-col space-y-5 rounded-2xl p-3"
                style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
              >
                <InformationList lines={cryptoInformationLines} />
              </View>
              <View className="mb-4 items-center justify-center space-y-4">
                <Text className="text-base font-normal text-primary-50">
                  {tMarket('currentBalance', { balance: Number(currentBalance).toLocaleString() })}
                </Text>
              </View>
            </SafeAreaScrollView>
            <View className="flex-1 justify-end px-7 pb-4">
              <Button
                className="py-5"
                title={tMarket('calculateFee')}
                onPress={handleCalculateFeeOnPress}
                disabled={usdAmount <= 0}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
