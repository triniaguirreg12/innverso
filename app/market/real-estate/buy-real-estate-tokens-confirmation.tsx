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
import { TOKEN_CONFIRMATION_INFORMATION_LINES } from '@/constants/tokens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useBalance } from '@/lib/api/balance';
import { useBuyRealEstate } from '@/lib/api/realState/useBuyRealEstate';
import { useBalance as useBalanceStore } from '@/lib/store';
import { formatUsdValue } from '@/utils/format';
import { getTokenInformationLines } from '@/utils/realEstate';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BuyRealEstateTokensConfirmationScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { realEstateItem, quantity, totalValue, id } = useLocalSearchParams();
  const { addToPortfolioBalance } = useBalanceStore();
  const { refetch: refetchBalance } = useBalance(undefined, false);
  const { mutate: buyRealEstateMutation, isPending } = useBuyRealEstate();

  const parsedRealEstateItem = useMemo(() => {
    try {
      if (typeof realEstateItem === 'string') {
        return JSON.parse(realEstateItem);
      } else if (typeof realEstateItem === 'object' && realEstateItem !== null) {
        return realEstateItem;
      } else {
        return null;
      }
    } catch (error) {
      return null;
    }
  }, [realEstateItem]);

  const parsedQuantity = useMemo(() => {
    return quantity ? Number(quantity) : 0;
  }, [quantity]);

  const parsedTotalValue = useMemo(() => {
    return totalValue ? Number(totalValue) : 0;
  }, [totalValue]);

  const tokenInformationLines = useMemo(() => {
    return getTokenInformationLines(
      parsedRealEstateItem,
      tMarket,
      TOKEN_CONFIRMATION_INFORMATION_LINES,
      parsedTotalValue,
      parsedQuantity
    );
  }, [parsedRealEstateItem, tMarket, parsedTotalValue, parsedQuantity]);

  const confirmationTitleText = useMemo(() => {
    return tMarket('purchaseConfirmationDescription', {
      amount: formatUsdValue(parsedTotalValue),
      active: parsedRealEstateItem?.name
    });
  }, [tMarket, parsedTotalValue, parsedRealEstateItem]);

  const handleBuyTokensOnPress = useCallback(() => {
    buyRealEstateMutation(
      {
        realEstateId: Number(id),
        fractionsQuantity: parsedQuantity
      },
      {
        onSuccess: () => {
          refetchBalance();
          addToPortfolioBalance(parsedTotalValue);
          router.push({
            pathname: Screens.PURCHASE_CONFIRMATIONS,
            params: {
              status: PurchaseStatus.SUCCESS,
              source: PurchaseSource.REAL_ESTATE,
              confirmationTitleText: confirmationTitleText,
              confirmationDescriptionText: tMarket('tokenWarningDisclaimer')
            }
          });
        },
        onError: () => {
          router.push({
            pathname: Screens.PURCHASE_CONFIRMATIONS,
            params: {
              status: PurchaseStatus.ERROR,
              source: PurchaseSource.REAL_ESTATE
            }
          });
        }
      }
    );
  }, [
    realEstateItem,
    buyRealEstateMutation,
    parsedQuantity,
    parsedTotalValue,
    confirmationTitleText,
    refetchBalance,
    addToPortfolioBalance,
    tMarket
  ]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('buyTokens')} />
        <SafeAreaScrollView contentContainerClassName="gap-y-8" className="flex-1 flex-col px-7 pt-4">
          <View
            className="mb-2 w-full flex-col space-y-5 rounded-2xl p-3"
            style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
          >
            <InformationList lines={tokenInformationLines} />
          </View>
          <WarningDisclaimer Icon={WarningIcon} message={tMarket('tokenWarningDisclaimer')} />
        </SafeAreaScrollView>
        <View className="flex-1 justify-end px-7 pb-4">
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
