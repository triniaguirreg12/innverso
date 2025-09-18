import background from '@/assets/images/background-3.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import Button from '@/components/common/Button';
import InformationList from '@/components/common/InformationLine/InformationList';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { cardShadow, translucentShadowColor } from '@/constants/Colors';
import { CRYPTO_CONFIRMATION_INFORMATION_LINES, CRYPTO_INFORMATION_LINES } from '@/constants/crypto';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { balanceActions, useBalance } from '@/lib/store';
import { getCryptoInformationLines } from '@/utils/crypto';
import { formatUsdValue } from '@/utils/format';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyCryptoTokensConfirmationScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, symbol, lastPrice, quantity, totalValue } = useLocalSearchParams();
  const { subtractFromCurrentBalance, addToPortfolioBalance } = useBalance();

  const parsedLastPrice = useMemo(() => {
    return lastPrice ? Number(lastPrice) : 0;
  }, [lastPrice]);

  const parsedQuantity = useMemo(() => {
    return quantity ? Number(quantity) : 0;
  }, [quantity]);

  const parsedTotalValue = useMemo(() => {
    return totalValue ? Number(totalValue) : 0;
  }, [totalValue]);

  // MOCK DATA
  const transactionFee = useMemo(() => {
    return parsedTotalValue * 0.025;
  }, [parsedTotalValue]);

  const total = useMemo(() => {
    return parsedTotalValue + transactionFee;
  }, [parsedTotalValue, transactionFee]);

  const cryptoInformationLines = useMemo(() => {
    return getCryptoInformationLines(
      id as string,
      name as string,
      symbol as string,
      parsedLastPrice,
      tMarket,
      parsedTotalValue,
      parsedQuantity,
      CRYPTO_CONFIRMATION_INFORMATION_LINES,
      transactionFee,
      total
    );
  }, [id, name, symbol, parsedLastPrice, tMarket, parsedTotalValue, parsedQuantity, transactionFee, total]);

  const confirmationTitleText = useMemo(() => {
    return tMarket('purchaseConfirmationDescription', {
      amount: formatUsdValue(parsedTotalValue),
      active: `${name} (${symbol})`
    });
  }, [tMarket, parsedTotalValue, name]);

  const handleBuyTokensOnPress = useCallback(() => {
    subtractFromCurrentBalance(total);
    addToPortfolioBalance(parsedTotalValue);
    router.push({
      pathname: Screens.PURCHASE_CONFIRMATIONS,
      params: {
        confirmationTitleText: confirmationTitleText,
        confirmationDescriptionText: tMarket('cryptoPurhcaseQuantityDescription', {
          quantity: parsedQuantity.toFixed(9),
          symbol: symbol
        })
      }
    });
  }, [confirmationTitleText, total]);

  return (
    <View className="flex-1 bg-cod-gray">
      <ImageBackground
        source={background}
        className="absolute inset-0"
        resizeMode="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('buyTokens')} />
        <SafeAreaScrollView contentContainerClassName="gap-y-8" className="flex-1 flex-col px-7 pt-4">
          <View
            className="mb-2 w-full flex-col space-y-5 rounded-2xl p-3"
            style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
          >
            <InformationList lines={cryptoInformationLines} />
          </View>
        </SafeAreaScrollView>
        <View className="flex-1 justify-end px-7 pb-4">
          <Button className="py-5" title={tMarket('confirmPurchase')} onPress={handleBuyTokensOnPress} />
        </View>
      </SafeAreaView>
    </View>
  );
}
