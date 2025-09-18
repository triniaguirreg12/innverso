import background from '@/assets/images/background-3.png';
import WarningIcon from '@/assets/svg/warning.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import InformationList from '@/components/common/InformationLine/InformationList';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import WarningDisclaimer from '@/components/common/WarningDisclaimer';
import { cardShadow, translucentShadowColor } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { STOCK_CONFIRMATION_INFORMATION_LINES } from '@/constants/stocks';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useBalance } from '@/lib/store';
import { formatUsdValue } from '@/utils/format';
import { getStockInformationLines } from '@/utils/market';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyStockTokensConfirmationScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { id, name, ticker, lastPrice, quantity, totalValue } = useLocalSearchParams();
  const { subtractFromStocksBalance, addToPortfolioBalance } = useBalance();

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
    subtractFromStocksBalance(total);
    addToPortfolioBalance(parsedTotalValue);
    router.push({
      pathname: Screens.PURCHASE_CONFIRMATIONS,
      params: {
        confirmationTitleText: confirmationTitleText,
        confirmationDescriptionText: tMarket('stockWarningDisclaimerDescription')
      }
    });
  }, [confirmationTitleText, total]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('buyStock')} />
        <SafeAreaScrollView contentContainerClassName="gap-y-8" className="flex-1 flex-col px-7 pt-4">
          <View
            className="my-2 w-full flex-col space-y-5 rounded-2xl p-3"
            style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
          >
            <InformationList lines={tokenInformationLines} />
          </View>
          <WarningDisclaimer Icon={WarningIcon} message={tMarket('stockWarningDisclaimer')} />
        </SafeAreaScrollView>
        <View className="flex-1 justify-end px-7 pb-4">
          <Button className="py-5" title={tMarket('confirmPurchase')} onPress={handleBuyTokensOnPress} />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
