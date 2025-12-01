import background from '@/assets/images/background-2.png';
import CurrencyIcon from '@/assets/svg/currency.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import BaseCard from '@/components/common/Card';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { router } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WithdrawalMethodsScreen() {
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);

  const handleBankWithdrawalPress = () => {
    router.push(Screens.WITHDRAWAL_QUOTE);
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tWithdrawal('withdrawalTitle')} />
          <View className="flex-1 px-5 pt-4">
            <View className="mb-6">
              <Text className="text-xl font-medium text-primary-50">{tWithdrawal('selectMethod')}</Text>
              <Text className="mt-2 text-sm font-normal text-primary-50/70">
                {tWithdrawal('selectMethodDescription')}
              </Text>
            </View>

            <SafeAreaScrollView className="flex-1">
              <View className="space-y-4">
                <BaseCard
                  title={tWithdrawal('bankWithdrawal')}
                  subtitle={tWithdrawal('bankWithdrawalDescription')}
                  Icon={CurrencyIcon}
                  iconSize={32}
                  onPress={handleBankWithdrawalPress}
                  color={ComponentColors.primary[50]}
                />
              </View>
            </SafeAreaScrollView>
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
