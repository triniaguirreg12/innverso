import background from '@/assets/images/background-3.png';
import WarningIcon from '@/assets/svg/warning.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import InformationList from '@/components/common/InformationLine/InformationList';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import WarningDisclaimer from '@/components/common/WarningDisclaimer';
import { cardShadow, translucentShadowColor } from '@/constants/Colors';
import { PurchaseSource, PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { STOCK_CONFIRMATION_INFORMATION_LINES, StocksSide } from '@/constants/stocks';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useBalance } from '@/lib/api/balance';
import { useBuyStocks } from '@/lib/api/stocks';
import { formatUsdValue } from '@/utils/format';
import { getStockInformationLines } from '@/utils/market';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SellStockTokensConfirmationScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, ticker, lastPrice, quantity, totalValue } = useLocalSearchParams();
  const { refetch: refetchBalance } = useBalance(undefined, false);
  const { mutate: sellStocksMutation, isPending } = useBuyStocks();

  const parsedQuantity = useMemo(() => {
    return quantity ? Number(quantity) : 0;
  }, [quantity]);

  const parsedLastPrice = useMemo(() => {
    return lastPrice ? Number(lastPrice) : 0;
  }, [lastPrice]);

  const parsedTotalValue = useMemo(() => {
    return totalValue ? Number(totalValue) : 0;
  }, [totalValue]);

  const tokenInformationLines = useMemo(() => {
    return getStockInformationLines(
      id as string,
      name as string,
      ticker as string,
      parsedLastPrice,
      tMarket,
      STOCK_CONFIRMATION_INFORMATION_LINES,
      parsedTotalValue,
      parsedQuantity
    );
  }, [id, name, ticker, parsedLastPrice, tMarket, parsedTotalValue, parsedQuantity]);

  const confirmationTitleText = useMemo(() => {
    return tMarket('saleConfirmationDescription', {
      amount: formatUsdValue(parsedTotalValue),
      active: `${name} (${ticker})`
    });
  }, [tMarket, parsedTotalValue, name, ticker]);

  const handleSellTokensOnPress = useCallback(() => {
    sellStocksMutation(
      {
        contractId: id as string,
        quantity: parsedQuantity,
        price: parsedLastPrice,
        side: StocksSide.SELL
      },
      {
        onSuccess: () => {
          refetchBalance();
          router.push({
            pathname: Screens.PURCHASE_CONFIRMATIONS,
            params: {
              status: PurchaseStatus.SUCCESS,
              source: PurchaseSource.STOCKS,
              confirmationTitleText: confirmationTitleText,
              confirmationDescriptionText: tMarket('sellWarningDisclaimerDescription')
            }
          });
        },
        onError: (error: unknown) => {
          console.error('Failed to sell stocks:', error);
          router.push({
            pathname: Screens.PURCHASE_CONFIRMATIONS,
            params: {
              status: PurchaseStatus.ERROR,
              source: PurchaseSource.STOCKS
            }
          });
        }
      }
    );
  }, [id, sellStocksMutation, parsedQuantity, parsedLastPrice, confirmationTitleText, refetchBalance, tMarket]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('sellStock')} />
        <SafeAreaScrollView className="flex-1 flex-col px-7 pt-4">
          <View className="mb-7 flex-col items-start justify-between">
            <Text className="text-left text-xl font-medium text-primary-50">
              {tMarket('sellTicker')}
            </Text>
            <Text className="text-left text-xl font-medium text-primary-50">
              {tMarket('buyTickerDetail', { ticker: `${name} - ${ticker}` })}
            </Text>
          </View>
          <View
            className="mb-14 w-full flex-col space-y-5 rounded-2xl p-3"
            style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
          >
            <InformationList lines={tokenInformationLines} />
          </View>
          <WarningDisclaimer Icon={WarningIcon} message={tMarket('sellWarningDisclaimer')} />
        </SafeAreaScrollView>
        <View className="px-7 pb-4">
          <Button
            className="py-5"
            title={isPending ? tMarket('processingSale') : tMarket('confirmSale')}
            onPress={handleSellTokensOnPress}
            disabled={isPending}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

