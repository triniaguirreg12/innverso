import background from '@/assets/images/background-3.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { CurrencyInput } from '@/components/common/CurrencyInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useStocksBalance } from '@/lib/store';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyStockActionsScreen() {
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
      pathname: Screens.STOCK_CONFIRMATION,
      params: {
        id: id,
        name: name,
        ticker: symbol,
        quantity: equivalentQuantity,
        totalValue: usdAmount
      }
    });
  }, [id, name, symbol, equivalentQuantity, usdAmount]);

  const currentBalance = useStocksBalance();

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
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
          <View className="mb-7 flex-col items-center justify-between">
            <CurrencyInput
              value={usdAmount}
              onChangeValue={handleAmountChange}
              placeholder="0.00"
              currency="USD"
              minValue={0}
            />
            <Text className="text-center text-xl font-normal text-primary-400">
              {tMarket('aproxQuantity', {
                quantity: Number(equivalentQuantity).toLocaleString(),
                symbol: symbol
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
            disabled={usdAmount <= 0}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
