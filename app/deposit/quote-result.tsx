import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useAcceptDepositQuote } from '@/lib/api/deposit';
import { router, useLocalSearchParams } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Linking, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositQuoteResultScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const {
    quoteId,
    originalAmount,
    convertedAmount,
    sourceCurrency,
    targetCurrency,
    exchangeRate,
    fee,
    expirationTime
  } = useLocalSearchParams();

  const acceptQuote = useAcceptDepositQuote();

  // Listen for deep link when returning from Koywe
  useEffect(() => {
    const subscription = Linking.addEventListener('url', ({ url }) => {
      if (url.includes('success=true')) {
        // Payment completed successfully
        router.replace({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tDeposit('depositConfirmationTitle'),
            confirmationDescriptionText: tDeposit('depositConfirmationDescription', {
              amount: formatCurrency(originalAmount as string, sourceCurrency as string),
              currency: sourceCurrency
            }),
            status: PurchaseStatus.SUCCESS
          }
        });
      }
    });

    return () => subscription.remove();
  }, [originalAmount, sourceCurrency]);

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

  const handleConfirm = async () => {
    if (!quoteId) {
      Alert.alert('Error', 'Invalid quote ID');
      return;
    }

    try {
      const result = await acceptQuote.mutateAsync(parseInt(quoteId as string));

      if (result.action === 'redirect') {
        // Open Koywe payment page in WebView
        const browserResult = await WebBrowser.openBrowserAsync(result.redirect.url, {
          dismissButtonStyle: 'close',
          presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET
        });

        // If user closes the browser without completing payment
        if (browserResult.type === 'cancel') {
          Alert.alert(
            tDeposit('paymentCancelled') || 'Payment Cancelled',
            tDeposit('paymentCancelledDescription') || 'You cancelled the payment process.'
          );
        }
      } else if (result.action === 'pay_with_bank') {
        // Handle bank transfer (show bank details)
        Alert.alert(
          'Bank Transfer',
          `Bank: ${result.bank_params.bank.details.name}\nAccount: ${result.bank_params.bank.accountNumber}`
        );
      }
    } catch (error: any) {
      console.error('Failed to accept quote:', error);
      Alert.alert('Error', error.message || 'Failed to process deposit. Please try again.');
    }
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
                      {formatCurrency(originalAmount as string, sourceCurrency as string)} {sourceCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youReceive')}</Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(convertedAmount as string, targetCurrency as string)} {targetCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('exchangeRate')}</Text>
                    <Text className="text-base font-semibold text-white">
                      1 {sourceCurrency} = {parseFloat(exchangeRate as string).toFixed(6)} {targetCurrency}
                    </Text>
                  </View>

                  {fee && parseFloat(fee as string) > 0 && (
                    <>
                      <View className="h-px w-full bg-separator" />
                      <View className="flex-row items-center justify-between">
                        <Text className="text-sm font-normal text-primary-50/70">Fee</Text>
                        <Text className="text-base font-semibold text-white">
                          ${parseFloat(fee as string).toFixed(2)} USD
                        </Text>
                      </View>
                    </>
                  )}

                  {expirationTime && (
                    <>
                      <View className="h-px w-full bg-separator" />
                      <View className="flex-row items-center justify-between">
                        <Text className="text-sm font-normal text-primary-50/70">Quote Expires</Text>
                        <Text className="text-base font-semibold text-white">
                          {new Date(parseInt(expirationTime as string) * 1000).toLocaleTimeString()}
                        </Text>
                      </View>
                    </>
                  )}
                </View>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={acceptQuote.isPending ? 'Processing...' : tDeposit('addMoney')}
              onPress={handleConfirm}
              intent="primary"
              disabled={acceptQuote.isPending}
            />
            {acceptQuote.isPending && (
              <View className="mt-2 flex items-center">
                <ActivityIndicator size="small" color={ComponentColors.primary[50]} />
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
