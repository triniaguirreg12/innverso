import background from '@/assets/images/background-1.png';
import WarningIcon from '@/assets/svg/circle-exclamation.svg';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { ComponentColors, ConfettiColors } from '@/constants/Colors';
import { dSizeX6_25, dSizeX12_5 } from '@/constants/dimensions';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { router, useLocalSearchParams } from 'expo-router';
import LottieView from 'lottie-react-native';
import React, { useCallback, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { Confetti, ConfettiMethods } from 'react-native-fast-confetti';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PurchaseConfirmationScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const {
    confirmationTitleText,
    confirmationDescriptionText,
    status: purchaseStatus
  } = useLocalSearchParams();

  const confettiRef = useRef<ConfettiMethods>(null);

  const handleGoBackToHomeScreen = useCallback(() => {
    router.push({
      pathname: Screens.DASHBOARD
    });
  }, []);

  if (purchaseStatus === PurchaseStatus.ERROR) {
    return (
      <BackgroundWrapper background={background}>
        <SafeAreaView className="flex-1 bg-transparent">
          <View className="flex-1 items-center justify-center gap-y-6 px-7">
            <WarningIcon width={dSizeX6_25} height={dSizeX6_25} color={ComponentColors.red} />
            <Text className="text-center text-2xl font-medium text-primary-50">
              {tMarket('purchaseFailed')}
            </Text>
            <Text className="text-center text-lg font-normal text-primary-50">
              {tMarket('purchaseFailedDescription')}
            </Text>
          </View>
          <View className="px-7 pb-4">
            <Button className="py-5" title={tMarket('backToHomeScreen')} onPress={handleGoBackToHomeScreen} />
          </View>
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper background={background}>
      <Confetti ref={confettiRef} isInfinite={true} colors={ConfettiColors} count={300} />
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1 items-center justify-center gap-y-6 px-7">
          <LottieView
            source={require('@/assets/lotties/success.json')}
            autoPlay
            loop={false}
            style={{ width: dSizeX12_5, height: dSizeX12_5 }}
          />
          <Text className="text-center text-2xl font-medium text-primary-50">{confirmationTitleText}</Text>
          <Text className="text-center text-lg font-normal text-primary-50">
            {confirmationDescriptionText}
          </Text>
        </View>
        <View className="px-7 pb-4">
          <Button className="py-5" title={tMarket('backToHomeScreen')} onPress={handleGoBackToHomeScreen} />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
