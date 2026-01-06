import Button from '@/components/common/Button';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { router } from 'expo-router';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

export interface BuySellButtonsProps {
  id: string;
  name: string;
  symbol: string;
  lastPrice: number;
  buyScreen: (typeof Screens)[keyof typeof Screens];
  sellScreen: (typeof Screens)[keyof typeof Screens];
}

export default function BuySellButtons({
  id,
  name,
  symbol,
  lastPrice,
  buyScreen,
  sellScreen
}: BuySellButtonsProps) {
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);

  const handleBuyOnPress = useCallback(() => {
    router.push({
      pathname: buyScreen,
      params: {
        id,
        name,
        symbol,
        lastPrice
      }
    });
  }, [id, name, symbol, lastPrice, buyScreen]);

  const handleSellOnPress = useCallback(() => {
    router.push({
      pathname: sellScreen,
      params: {
        id,
        name,
        symbol,
        lastPrice
      }
    });
  }, [id, name, symbol, lastPrice, sellScreen]);

  return (
    <View className="mb-8 w-full flex-row items-center justify-center gap-x-3">
      <View className="flex-1">
        <Button
          className="flex-1"
          intent="secondary"
          title={tActions('buy')}
          onPress={handleBuyOnPress}
        ></Button>
      </View>
      <View className="flex-1">
        <Button className="flex-1" title={tActions('sell')} onPress={handleSellOnPress}></Button>
      </View>
    </View>
  );
}
