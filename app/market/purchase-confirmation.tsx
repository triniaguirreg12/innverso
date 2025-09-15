import DoubleCheckIcon from '@/assets/svg/double-check.svg';
import Button from '@/components/common/Button';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PurchaseConfirmationScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { confirmationTitleText, confirmationDescriptionText } = useLocalSearchParams();

  const handleGoBackToHomeScreen = useCallback(() => {
    router.push({
      pathname: Screens.DASHBOARD
    });
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-main-background">
      <View className="flex-1 items-center justify-center gap-y-6 px-7">
        <DoubleCheckIcon color={ComponentColors.makoGrey} />
        <Text className="text-center text-2xl font-medium text-neutral-900">{confirmationTitleText}</Text>
        <Text className="text-center text-lg font-normal text-neutral-600">
          {confirmationDescriptionText}
        </Text>
      </View>
      <View className="px-7 pb-4">
        <Button className="py-5" title={tMarket('backToHomeScreen')} onPress={handleGoBackToHomeScreen} />
      </View>
    </SafeAreaView>
  );
}
