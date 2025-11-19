import background from '@/assets/images/background-2.png';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function DepositSuccessScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { amount, currency } = useLocalSearchParams();

  const handleGoToDashboard = () => {
    router.replace(Screens.DASHBOARD as any);
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1 items-center justify-center px-7">
          <View className="items-center space-y-6">
            {/* Success Icon */}
            <View className="mb-4 h-24 w-24 items-center justify-center rounded-full bg-green-500/20">
              <Ionicons name="checkmark-circle" size={80} color="#22c55e" />
            </View>

            {/* Success Message */}
            <Text className="text-center text-2xl font-bold text-white">
              {tDeposit('depositSuccessTitle')}
            </Text>

            <Text className="text-center text-base text-primary-50/70">
              {tDeposit('depositSuccessDescription')}
            </Text>

            {/* Amount Info */}
            {amount && currency && (
              <View className="mt-4 rounded-3xl border border-white/20 bg-black/40 px-8 py-4">
                <Text className="text-center text-sm text-primary-50/70">
                  {tDeposit('depositedAmount')}
                </Text>
                <Text className="mt-2 text-center text-2xl font-bold text-white">
                  ${parseFloat(amount as string).toLocaleString()} {currency}
                </Text>
              </View>
            )}

            <View className="mt-4 rounded-2xl border border-blue-500/30 bg-blue-500/10 p-4">
              <Text className="text-center text-sm text-blue-200">
                {tDeposit('depositProcessingNotice')}
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Button */}
        <View className="px-7 pb-5">
          <Button
            className="py-5"
            title={tCommon('goToDashboard')}
            onPress={handleGoToDashboard}
            intent="primary"
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

