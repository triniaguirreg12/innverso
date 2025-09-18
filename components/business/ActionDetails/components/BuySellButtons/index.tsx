import Button from '@/components/common/Button';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Action } from '@/lib/types/actions';
import { router } from 'expo-router';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

export default function BuySellButtons({ actionItem }: { actionItem: Action }) {
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);
  const { id, name, ticker, lastPrice } = actionItem;

  const handleBuyOnPress = useCallback(() => {
    router.push({
      pathname: Screens.BUY_STOCK_ACTIONS,
      params: {
        id,
        name,
        ticker,
        lastPrice
      }
    });
  }, [id, name, ticker, lastPrice]);

  const handleSellOnPress = useCallback(() => {
    console.log('sell');
  }, []);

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
