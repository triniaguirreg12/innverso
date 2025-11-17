import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { EXCHANGE_RATE } from '@/constants/deposit';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Currency } from '@/lib/types/deposit';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositQuoteResultScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { originalAmount, convertedAmount, selectedCurrency, convertedCurrency } = useLocalSearchParams();

  const formatCurrency = (value: string, currency: string) => {
    const numValue = parseFloat(value);
    if (currency === 'CLP') {
      return numValue.toLocaleString('es-CL', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
    }
    return numValue.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleConfirm = () => {
    const formattedOriginalAmount = formatCurrency(originalAmount as string, selectedCurrency as string);
    const formattedConvertedAmount = formatCurrency(convertedAmount as string, convertedCurrency as string);

    router.push({
      pathname: Screens.PURCHASE_CONFIRMATIONS,
      params: {
        confirmationTitleText: tDeposit('depositConfirmationTitle'),
        confirmationDescriptionText: tDeposit('depositConfirmationDescription', {
          amount: formattedOriginalAmount,
          currency: selectedCurrency
        }),
        status: PurchaseStatus.SUCCESS
      }
    });
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('quoteTitle')} />
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
            <View className="space-y-6">
              {/* Quote Result Card */}
              <View className="mt-4 rounded-3xl border border-white/20 bg-black/40 p-5">
                <Text className="mb-4 text-xl font-medium text-white">{tDeposit('quoteResult')}</Text>

                <View className="space-y-3">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youDeposit')}</Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(originalAmount as string, selectedCurrency as string)}{' '}
                      {selectedCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youReceive')}</Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(convertedAmount as string, convertedCurrency as string)}{' '}
                      {convertedCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('exchangeRate')}</Text>
                    <Text className="text-base font-semibold text-white">
                      {selectedCurrency === 'USD'
                        ? `1 USD = ${EXCHANGE_RATE.toLocaleString()} CLP`
                        : `1 CLP = ${(1 / EXCHANGE_RATE).toFixed(6)} USD`}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button className="py-5" title={tDeposit('addMoney')} onPress={handleConfirm} intent="primary" />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
