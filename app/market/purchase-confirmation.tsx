import homeBackground from '@/assets/images/background-1.png';
import DoubleCheckIcon from '@/assets/svg/double-check.svg';
import Button from '@/components/common/Button';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { ImageBackground, Text, View } from 'react-native';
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
    <View className="bg-cod-gray flex-1">
      <ImageBackground
        source={homeBackground}
        className="absolute inset-0"
        resizeMode="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1 items-center justify-center gap-y-6 px-7">
          <DoubleCheckIcon color={ComponentColors.secondary[500]} />
          <Text className="text-center text-2xl font-medium text-primary-50">{confirmationTitleText}</Text>
          <Text className="text-center text-lg font-normal text-primary-50">
            {confirmationDescriptionText}
          </Text>
        </View>
        <View className="px-7 pb-4">
          <Button className="py-5" title={tMarket('backToHomeScreen')} onPress={handleGoBackToHomeScreen} />
        </View>
      </SafeAreaView>
    </View>
  );
}
