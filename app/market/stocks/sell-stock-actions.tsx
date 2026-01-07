import WarningIcon from '@/assets/svg/warning.svg';
import background from '@/assets/images/background-3.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import QuantitySelector from '@/components/common/QuantitySelector';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useGetAvailableStocks } from '@/lib/api/stocks';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SellStockActionsScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, symbol, lastPrice } = useLocalSearchParams();
  const [quantity, setQuantity] = useState(0);

  const { data: availableStocksData, isLoading: isLoadingAvailableStocks } = useGetAvailableStocks({
    variables: { contractId: id as string },
    enabled: !!id
  });

  const availableTokens = useMemo(() => {
    return availableStocksData?.quantity || 0;
  }, [availableStocksData]);

  const parsedLastPrice = useMemo(() => {
    return lastPrice ? Number(lastPrice) : 0;
  }, [lastPrice]);

  const totalValue = useMemo(() => {
    return parsedLastPrice * quantity;
  }, [parsedLastPrice, quantity]);

  const handleCalculateFeeOnPress = useCallback(() => {
    router.push({
      pathname: Screens.SELL_STOCK_CONFIRMATION,
      params: {
        id: id,
        name: name,
        ticker: symbol,
        quantity: quantity,
        totalValue: totalValue,
        lastPrice: parsedLastPrice
      }
    });
  }, [id, name, symbol, quantity, totalValue, parsedLastPrice]);

  const hasNoStocksToSell = availableTokens === 0;
  const isButtonDisabled = quantity <= 0 || hasNoStocksToSell;

  if (isLoadingAvailableStocks) {
    return (
      <BackgroundWrapper background={background}>
        <SafeAreaView className="flex-1 items-center justify-center bg-transparent">
          <ActivityIndicator size="large" color="#C9A227" />
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tMarket('sellStock')} />
            <SafeAreaScrollView className="flex-1 flex-col px-7 pt-4">
              <View className="mb-10 flex-col items-start justify-between">
                <Text className="text-left text-xl font-medium text-primary-50">
                  {tMarket('sellTicker')}
                </Text>
                <Text className="text-left text-xl font-medium text-primary-50">
                  {tMarket('buyTickerDetail', { ticker: `${name} - ${symbol}` })}
                </Text>
              </View>
              <View className="mb-4 flex-col items-center justify-between">
                <QuantitySelector
                  value={quantity}
                  onValueChange={setQuantity}
                  min={0}
                  max={hasNoStocksToSell ? 0 : availableTokens}
                  disabled={hasNoStocksToSell}
                />
                <Text className="mt-5 text-center text-xl font-normal text-primary-400">
                  {tMarket('aproxUsd', {
                    amount: Number(totalValue).toLocaleString()
                  })}
                </Text>
              </View>
              {hasNoStocksToSell ? (
                <View className="mb-4 flex-row items-center rounded-lg border border-secondary-500 bg-secondary-500/20 p-4">
                  <WarningIcon width={24} height={24} color="#C9A227" />
                  <Text className="ml-3 flex-1 text-base font-normal text-secondary-500">
                    {tMarket('noStocksToSell')}
                  </Text>
                </View>
              ) : (
                <View className="mb-4 items-center justify-center space-y-4">
                  <Text className="text-base font-normal text-primary-50">
                    {tMarket('availableTokensToSell', { tokens: availableTokens })}
                  </Text>
                </View>
              )}
            </SafeAreaScrollView>
            <View className="px-7 pb-4">
              <Button
                className="py-5"
                title={tMarket('calculateFee')}
                onPress={handleCalculateFeeOnPress}
                disabled={isButtonDisabled}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

