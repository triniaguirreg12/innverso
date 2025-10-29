import background from '@/assets/images/background-3.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import InformationList from '@/components/common/InformationLine/InformationList';
import QuantitySelector from '@/components/common/QuantitySelector';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { cardShadow, translucentShadowColor } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TOKEN_INFORMATION_LINES } from '@/constants/tokens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCurrentBalance } from '@/lib/store';
import { getTokenInformationLines } from '@/utils/realEstate';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyRealEstateTokensScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { realEstateItem, propertyId, fractionValue } = useLocalSearchParams();
  const [quantity, setQuantity] = useState(1);

  const parsedRealEstateItem = useMemo(() => {
    try {
      return realEstateItem ? JSON.parse(realEstateItem as string) : null;
    } catch (error) {
      return null;
    }
  }, [realEstateItem]);

  const parsedFractionValue = useMemo(() => {
    return fractionValue ? Number(fractionValue) : 0;
  }, [fractionValue]);

  const totalValue = useMemo(() => {
    return parsedFractionValue * quantity;
  }, [parsedFractionValue, quantity]);

  const handleQuantityChange = useCallback((newQuantity: number) => {
    setQuantity(newQuantity);
  }, []);

  const handleCalculateFeeOnPress = useCallback(() => {
    router.push({
      pathname: Screens.BUY_REAL_ESTATE_TOKENS_CONFIRMATION,
      params: {
        realEstateItem: realEstateItem,
        quantity: quantity,
        totalValue: totalValue,
        id: propertyId
      }
    });
  }, [quantity, totalValue, propertyId, realEstateItem]);

  const tokenInformationLines = useMemo(() => {
    return getTokenInformationLines(parsedRealEstateItem, tMarket, TOKEN_INFORMATION_LINES, totalValue);
  }, [parsedRealEstateItem, tMarket, totalValue]);

  const currentBalance = useCurrentBalance();

  const maxQuantity = useMemo(() => {
    return Math.floor(Number(currentBalance) / (parsedRealEstateItem?.pricePerFraction ?? 0));
  }, [currentBalance, parsedRealEstateItem?.pricePerFraction]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('buyTokens')} />
        <SafeAreaScrollView contentContainerClassName="gap-y-5" className="flex-1 flex-col px-7 pt-4">
          <Text className="text-center text-xl font-medium text-primary-50">
            {tMarket('buyTokensDescription')}
          </Text>
          <View className="items-center">
            <QuantitySelector
              value={quantity}
              onValueChange={handleQuantityChange}
              min={1}
              max={maxQuantity}
            />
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
    </BackgroundWrapper>
  );
}
