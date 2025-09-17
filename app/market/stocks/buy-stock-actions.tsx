import background from '@/assets/images/background-3.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import Button from '@/components/common/Button';
import InformationList from '@/components/common/InformationLine/InformationList';
import QuantitySelector from '@/components/common/QuantitySelector';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { cardShadow, translucentShadowColor } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { STOCK_INFORMATION_LINES } from '@/constants/stocks';
import { TOKEN_INFORMATION_LINES } from '@/constants/tokens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCurrentBalance, useStocksBalance } from '@/lib/store';
import { getInformationLines } from '@/utils/market';
import { getTokenInformationLines } from '@/utils/realEstate';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyStockActionsScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, ticker, lastPrice } = useLocalSearchParams();
  const [quantity, setQuantity] = useState(1);

  const parsedLastPrice = useMemo(() => {
    return lastPrice ? Number(lastPrice) : 0;
  }, [lastPrice]);

  const handleQuantityChange = useCallback((newQuantity: number) => {
    setQuantity(newQuantity);
  }, []);

  const totalValue = useMemo(() => {
    return parsedLastPrice * quantity;
  }, [parsedLastPrice, quantity]);

  const handleCalculateFeeOnPress = useCallback(() => {
    router.push({
      pathname: Screens.STOCK_CONFIRMATION,
      params: {
        id: id,
        name: name,
        ticker: ticker,
        quantity: quantity,
        totalValue: totalValue
      }
    });
  }, [quantity, totalValue]);

  const tokenInformationLines = useMemo(() => {
    return getInformationLines(
      id as string,
      name as string,
      ticker as string,
      parsedLastPrice,
      tMarket,
      STOCK_INFORMATION_LINES,
      totalValue
    );
  }, [id, name, ticker, parsedLastPrice, tMarket, totalValue]);

  const currentBalance = useStocksBalance();

  return (
    <View className="flex-1 bg-cod-gray">
      <ImageBackground
        source={background}
        className="absolute inset-0"
        resizeMode="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('buyStock')} />
        <SafeAreaScrollView contentContainerClassName="gap-y-5" className="flex-1 flex-col px-7 pt-4">
          <Text className="text-center text-xl font-medium text-primary-50">
            {tMarket('buyTicker', { ticker: ticker })}
          </Text>
          <View className="items-center">
            <QuantitySelector value={quantity} onValueChange={handleQuantityChange} min={1} max={999} />
          </View>
          <View
            className="mb-2 w-full flex-col space-y-5 rounded-2xl p-3"
            style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
          >
            <InformationList lines={tokenInformationLines} />
          </View>
          <View className="mb-4 items-center justify-center space-y-4">
            <Text className="text-base font-normal text-primary-50">
              {tMarket('currentBalance', { balance: Number(currentBalance).toLocaleString() })}
            </Text>
          </View>
        </SafeAreaScrollView>
        <View className="flex-1 justify-end px-7 pb-4">
          <Button className="py-5" title={tMarket('calculateFee')} onPress={handleCalculateFeeOnPress} />
        </View>
      </SafeAreaView>
    </View>
  );
}
