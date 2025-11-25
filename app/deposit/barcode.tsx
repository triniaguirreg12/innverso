import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import type { CashDepositResponse } from '@/lib/types/deposit';
import { router, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositBarcodeScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { depositData } = useLocalSearchParams<{ depositData?: string }>();

  const deposit: CashDepositResponse | null = useMemo(() => {
    if (!depositData) return null;
    try {
      return JSON.parse(depositData) as CashDepositResponse;
    } catch {
      return null;
    }
  }, [depositData]);

  const formatCurrency = (value: number, currency: string) => {
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  if (!deposit) {
    return (
      <BackgroundWrapper background={background}>
        <SafeAreaView className="flex-1 bg-transparent">
          <PrimaryAppBar title={tDeposit('barcodeTitle')} />
          <View className="flex-1 items-center justify-center px-5">
            <Text className="text-center text-lg text-primary-50">
              {tDeposit('error') || 'Error loading barcode'}
            </Text>
          </View>
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tDeposit('barcodeTitle')} buildDefaultLeading={false} />
        <SafeAreaScrollView className="flex-1 px-5 pt-4">
          <View className="items-center">
            <Text className="mb-4 text-center text-base text-primary-50/70">
              {tDeposit('barcodeSubtitle')}
            </Text>

            {/* Barcode Display */}
            <View
              className="mb-6 w-full items-center justify-center rounded-2xl p-6"
              style={{ backgroundColor: ComponentColors.tertiary[500] }}
            >
              {/* Barcode - Display as text for now, backend should provide barcode image/data */}
              <View className="mb-4 w-full items-center">
                <Text className="mb-2 text-sm text-primary-50/70">{tDeposit('referenceCode')}</Text>
                <Text className="text-2xl font-bold text-primary-50" style={{ fontFamily: 'monospace' }}>
                  {deposit.barcode}
                </Text>
              </View>

              {/* Barcode visual representation (simplified) */}
              <View className="w-full">
                <View className="h-32 w-full items-center justify-center rounded-lg bg-white p-4">
                  <Text className="text-xs text-gray-500">Barcode Image</Text>
                  <Text className="mt-2 text-center font-mono text-lg">{deposit.barcode}</Text>
                </View>
              </View>
            </View>

            {/* Deposit Details */}
            <View
              className="mb-6 w-full rounded-2xl p-5"
              style={{ backgroundColor: ComponentColors.secondary[500] + '0A' }}
            >
              <Text className="mb-4 text-lg font-semibold text-primary-50">
                {tDeposit('depositDetails')}
              </Text>

              <View className="space-y-3">
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-primary-50/70">{tDeposit('amount')}</Text>
                  <Text className="text-base font-semibold text-primary-50">
                    ${formatCurrency(deposit.amount, deposit.currency)} {deposit.currency}
                  </Text>
                </View>

                <View className="h-px w-full bg-separator" />

                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-primary-50/70">{tDeposit('referenceCode')}</Text>
                  <Text className="text-base font-semibold text-primary-50">{deposit.referenceCode}</Text>
                </View>

                {deposit.retailer && (
                  <>
                    <View className="h-px w-full bg-separator" />
                    <View className="flex-row items-center justify-between">
                      <Text className="text-sm text-primary-50/70">{tDeposit('location')}</Text>
                      <Text className="text-base font-semibold text-primary-50">{deposit.retailer.name}</Text>
                    </View>
                  </>
                )}
              </View>
            </View>
          </View>
        </SafeAreaScrollView>

        <View className="px-5 pb-5">
          <Button
            className="py-3"
            title={tDeposit('barcodeCancel')}
            onPress={() => router.replace(Screens.DEPOSIT_METHODS)}
            intent="secondary"
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

