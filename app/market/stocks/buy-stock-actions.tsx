import background from '@/assets/images/background-3.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import QuantitySelector from '@/components/common/QuantitySelector';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useBalance } from '@/lib/api/balance';
import { useCurrentBalance, useStocksBalance } from '@/lib/store';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyStockActionsScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, symbol, lastPrice } = useLocalSearchParams();
  const [quantity, setQuantity] = useState(0);

  const parsedLastPrice = useMemo(() => {
    return lastPrice ? Number(lastPrice) : 0;
  }, [lastPrice]);

  const totalValue = useMemo(() => {
    return parsedLastPrice * quantity;
  }, [parsedLastPrice, quantity]);

  const handleCalculateFeeOnPress = useCallback(() => {
    router.push({
      pathname: Screens.STOCK_CONFIRMATION,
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

  const currentBalance = useCurrentBalance();

  const maxQuantity = useMemo(() => {
    if (isNaN(Number(currentBalance)) || Number(currentBalance) <= 0) return 0;
    return Math.floor(Number(currentBalance) / parsedLastPrice);
  }, [currentBalance, parsedLastPrice]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tMarket('buyStock')} />
            <SafeAreaScrollView className="flex-1 flex-col px-7 pt-4">
              <View className="mb-10 flex-col items-start justify-between">
                <Text className="text-left text-xl font-medium text-primary-50">
                  {tMarket('buyTicker', { ticker: symbol })}
                </Text>
                <Text className="text-left text-xl font-medium text-primary-50">
                  {tMarket('buyTickerDetail', { ticker: `${name} - ${symbol}` })}
                </Text>
              </View>
              <View className="mb-4 flex-col items-center justify-between">
                <QuantitySelector value={quantity} onValueChange={setQuantity} min={1} max={maxQuantity} />
                <Text className="mt-5 text-center text-xl font-normal text-primary-400">
                  {tMarket('aproxUsd', {
                    amount: Number(totalValue).toLocaleString()
                  })}
                </Text>
              </View>
              <View className="mb-4 items-center justify-center space-y-4">
                <Text className="text-base font-normal text-primary-50">
                  {tMarket('currentBalanceForStocks', { balance: Number(currentBalance).toLocaleString() })}
                </Text>
              </View>
            </SafeAreaScrollView>
            <View className="px-7 pb-4">
              <Button
                className="py-5"
                title={tMarket('calculateFee')}
                onPress={handleCalculateFeeOnPress}
                disabled={quantity <= 0}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
