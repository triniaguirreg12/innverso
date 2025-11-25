import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { DepositProvider } from '@/constants/deposit';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useAcceptDepositQuote } from '@/lib/api/deposit';
import { useCountryCode } from '@/lib/store';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositQuoteResultScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const countryCode = useCountryCode();
  const {
    quoteId,
    originalAmount,
    convertedAmount,
    sourceCurrency,
    targetCurrency,
    exchangeRate,
    fee,
    expirationTime,
    provider,
    methodType
  } = useLocalSearchParams();

  const acceptQuote = useAcceptDepositQuote();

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

    console.log('[QUOTE_RESULT] Starting quote acceptance, quoteId:', quoteId);

    try {
      const result = await acceptQuote.mutateAsync(parseInt(quoteId as string));

      console.log('[QUOTE_RESULT] Quote accepted, result:', JSON.stringify(result, null, 2));

      // Handle Koywe provider (CL, PE, MX, AR)
      if (provider === DepositProvider.KOYWE) {
        if (result.action === 'redirect') {
          // Chile: WebView payment flow
          console.log('[QUOTE_RESULT] Koywe Chile WebView flow, URL:', result.redirect.url);
          router.push({
            pathname: Screens.DEPOSIT_KOYWE_WEBVIEW,
            params: {
              depositUrl: result.redirect.url,
              amount: originalAmount as string,
              currency: sourceCurrency as string
            }
          });
        } else if (result.action === 'pay_with_bank') {
          // Peru, Mexico, Argentina: Manual bank transfer
          console.log('[QUOTE_RESULT] Koywe bank transfer flow for PE/MX/AR');
          router.push({
            pathname: Screens.DEPOSIT_RECEIPT,
            params: {
              bankDetails: JSON.stringify(result.bank_params),
              sourceCurrency: sourceCurrency as string,
              targetCurrency: targetCurrency as string
            }
          });
        }
      }
      // Handle CFX provider (USA - Cash)
      else if (provider === DepositProvider.CFX && result.action === 'pay_with_bank') {
        console.log('[QUOTE_RESULT] CFX cash deposit flow');
        router.push({
          pathname: Screens.DEPOSIT_CASH_INSTRUCTIONS,
          params: {
            bankDetails: JSON.stringify(result.bank_params),
            sourceCurrency: sourceCurrency as string,
            targetCurrency: targetCurrency as string
          }
        });
      }
      // Handle Bridge provider (USA - Bank)
      else if (provider === DepositProvider.BRIDGE) {
        if (result.action === 'redirect') {
          // Bridge: WebView payment flow
          console.log('[QUOTE_RESULT] Bridge WebView flow, URL:', result.redirect.url);
          router.push({
            pathname: Screens.DEPOSIT_BRIDGE_WEBVIEW,
            params: {
              depositUrl: result.redirect.url,
              amount: originalAmount as string,
              currency: sourceCurrency as string
            }
          });
        } else if (result.action === 'pay_with_bank') {
          // Fallback to bank transfer if no redirect
          console.log('[QUOTE_RESULT] Bridge bank transfer flow');
          router.push({
            pathname: Screens.DEPOSIT_RECEIPT,
            params: {
              bankDetails: JSON.stringify(result.bank_params),
              sourceCurrency: sourceCurrency as string,
              targetCurrency: targetCurrency as string
            }
          });
        }
      }
    } catch (error: any) {
      console.error('[QUOTE_RESULT] Error accepting quote:', {
        message: error.message,
        name: error.name,
        stack: error.stack,
        fullError: JSON.stringify(error, Object.getOwnPropertyNames(error))
      });

      // Try to get more details from the mutation error
      if (acceptQuote.error) {
        console.error('[QUOTE_RESULT] Mutation error details:', {
          status: acceptQuote.error.status,
          problem: acceptQuote.error.problem,
          data: acceptQuote.error.data,
          originalError: acceptQuote.error.originalError
        });
      }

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
