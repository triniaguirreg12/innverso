import background from '@/assets/images/background-2.png';
import CurrencyIcon from '@/assets/svg/currency.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import BaseCard from '@/components/common/Card';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { DepositMethodType, DepositProvider, getDepositMethodsForCountry } from '@/constants/deposit';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCountryCode } from '@/lib/store';
import { DepositMethodOption } from '@/lib/types/deposit';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositMethodsScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const countryCode = useCountryCode();

  // Get available deposit methods for the user's country
  const availableMethods = useMemo(() => {
    const methods = getDepositMethodsForCountry(countryCode);

    return methods.map(({ provider, method }): DepositMethodOption => {
      // Create method option based on provider and method type
      if (provider === DepositProvider.KOYWE && method === DepositMethodType.BANK) {
        return {
          id: 'koywe-bank',
          provider: DepositProvider.KOYWE,
          methodType: DepositMethodType.BANK,
          title: tDeposit('bankDeposit'),
          description: tDeposit('bankDepositKoyweDescription')
        };
      }

      if (provider === DepositProvider.CFX && method === DepositMethodType.CASH) {
        return {
          id: 'cfx-cash',
          provider: DepositProvider.CFX,
          methodType: DepositMethodType.CASH,
          title: tDeposit('cashDeposit'),
          description: tDeposit('processingTime')
        };
      }

      if (provider === DepositProvider.BRIDGE && method === DepositMethodType.BANK) {
        return {
          id: 'bridge-bank',
          provider: DepositProvider.BRIDGE,
          methodType: DepositMethodType.BANK,
          title: tDeposit('bankDepositBridgeDescription'),
          description: tDeposit('processingTime')
        };
      }

      // Fallback
      return {
        id: `${provider}-${method}`.toLowerCase(),
        provider,
        methodType: method,
        title: tDeposit('bankDeposit'),
        description: tDeposit('bankDepositDescription')
      };
    });
  }, [countryCode, tDeposit]);

  const handleDepositMethodPress = (methodOption: DepositMethodOption) => {
    // CFX cash deposits skip quote flow and go directly to address selection
    if (methodOption.provider === DepositProvider.CFX && methodOption.methodType === DepositMethodType.CASH) {
      router.push({
        pathname: Screens.DEPOSIT_ADDRESS
      });
      return;
    }

    // Navigate to quote screen with provider and method info
    router.push({
      pathname: Screens.DEPOSIT_QUOTE,
      params: {
        provider: methodOption.provider,
        methodType: methodOption.methodType
      }
    });
  };

  // Show message if no deposit methods available for country
  if (availableMethods.length === 0) {
    return (
      <BackgroundWrapper background={background}>
        <SafeAreaView className="flex-1 bg-transparent">
          <View className="flex-1">
            <PrimaryAppBar title={tDeposit('depositTitle')} />
            <View className="flex-1 items-center justify-center px-5">
              <Text className="text-center text-lg font-medium text-primary-50">
                {tDeposit('noDepositMethodsAvailable')}
              </Text>
              <Text className="mt-2 text-center text-sm text-primary-50/70">
                {tDeposit('noDepositMethodsAvailableDescription')}
              </Text>
            </View>
          </View>
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('depositTitle')} />
          <View className="flex-1 px-5 pt-4">
            <View className="mb-6">
              <Text className="text-xl font-medium text-primary-50">{tDeposit('selectMethod')}</Text>
              <Text className="mt-2 text-sm font-normal text-primary-50/70">
                {tDeposit('selectMethodDescription')}
              </Text>
            </View>

            <SafeAreaScrollView className="flex-1">
              <View className="gap-y-4">
                {availableMethods.map(method => (
                  <BaseCard
                    key={method.id}
                    title={method.title}
                    subtitle={method.description}
                    Icon={CurrencyIcon}
                    iconSize={32}
                    onPress={() => handleDepositMethodPress(method)}
                    color={ComponentColors.primary[50]}
                  />
                ))}
              </View>
            </SafeAreaScrollView>
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
