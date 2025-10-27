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
import { useBuyStocks } from '@/lib/api/stocks';
import { useBalance } from '@/lib/store';
import { formatUsdValue } from '@/utils/format';
import { getStockInformationLines } from '@/utils/market';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyStockTokensConfirmationScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, ticker, lastPrice, quantity, totalValue } = useLocalSearchParams();
  const { subtractFromStocksBalance, addToPortfolioBalance } = useBalance();

  const { mutate: buyStocksMutation, isPending } = useBuyStocks();

  const parsedQuantity = useMemo(() => {
    return quantity ? Number(quantity) : 0;
  }, [quantity]);

  const parsedLastPrice = useMemo(() => {
    return lastPrice ? Number(lastPrice) : 0;
  }, [lastPrice]);

  const parsedTotalValue = useMemo(() => {
    return totalValue ? Number(totalValue) : 0;
  }, [totalValue]);

  // MOCK DATA
  const transactionFee = useMemo(() => {
    return parsedTotalValue * 0.02;
  }, [parsedTotalValue]);

  const total = useMemo(() => {
    return parsedTotalValue + transactionFee;
  }, [parsedTotalValue, transactionFee]);

  const tokenInformationLines = useMemo(() => {
    return getStockInformationLines(
      id as string,
      name as string,
      ticker as string,
      parsedLastPrice,
      tMarket,
      STOCK_CONFIRMATION_INFORMATION_LINES,
      parsedTotalValue,
      parsedQuantity,
      transactionFee,
      total
    );
  }, [id, name, ticker, parsedLastPrice, tMarket, parsedTotalValue, parsedQuantity, transactionFee, total]);

  const confirmationTitleText = useMemo(() => {
    return tMarket('purchaseConfirmationDescription', {
      amount: formatUsdValue(parsedTotalValue),
      active: `${name} (${ticker})`
    });
  }, [tMarket, total, name]);

  const handleBuyTokensOnPress = useCallback(() => {
    buyStocksMutation(
      {
        contractId: id as string,
        quantity: parsedQuantity,
        price: parsedLastPrice,
        side: StocksSide.BUY
      },
      {
        onSuccess: () => {
          subtractFromStocksBalance(total);
          addToPortfolioBalance(parsedTotalValue);
          router.push({
            pathname: Screens.PURCHASE_CONFIRMATIONS,
            params: {
              status: PurchaseStatus.SUCCESS,
              source: PurchaseSource.STOCKS,
              confirmationTitleText: confirmationTitleText,
              confirmationDescriptionText: tMarket('stockWarningDisclaimerDescription')
            }
          });
        },
        onError: (error: unknown) => {
          console.error('Failed to buy stocks:', error);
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
  }, [
    id,
    buyStocksMutation,
    parsedQuantity,
    parsedLastPrice,
    total,
    parsedTotalValue,
    confirmationTitleText,
    subtractFromStocksBalance,
    addToPortfolioBalance,
    tMarket
  ]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('buyStock')} />
        <SafeAreaScrollView className="flex-1 flex-col px-7 pt-4">
          <View className="mb-7 flex-col items-start justify-between">
            <Text className="text-left text-xl font-medium text-primary-50">
              {tMarket('buyTicker', { ticker: ticker })}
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
          <WarningDisclaimer Icon={WarningIcon} message={tMarket('stockWarningDisclaimer')} />
        </SafeAreaScrollView>
        <View className="px-7 pb-4">
          <Button
            className="py-5"
            title={isPending ? tMarket('processingPurchase') : tMarket('confirmPurchase')}
            onPress={handleBuyTokensOnPress}
            disabled={isPending}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
