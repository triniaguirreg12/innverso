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
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositQuoteResultScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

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
      Alert.alert(tCommon('error'), tDeposit('invalidQuoteId'));
      return;
    }

    try {
      const result = await acceptQuote.mutateAsync(parseInt(quoteId as string));

      // Handle Koywe provider (CL, PE, MX, AR)
      if (provider === DepositProvider.KOYWE) {
        if (result.action === 'redirect') {
          // Chile: WebView payment flow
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
          // Bridge: Bank transfer instructions screen
          router.push({
            pathname: Screens.DEPOSIT_BRIDGE_BANK_INSTRUCTIONS,
            params: {
              bankDetails: JSON.stringify(result.bank_params),
              sourceCurrency: sourceCurrency as string,
              targetCurrency: targetCurrency as string,
              originalAmount: originalAmount as string,
              fee: fee as string
            }
          });
        }
      }
    } catch (error: any) {
      Alert.alert(tCommon('error'), error.message);
    }
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('quoteTitle')} />
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
            <View className="space-y-6">
              <View className="mt-4 rounded-3xl border border-white/20 bg-black/40 p-5">
                <Text className="mb-4 text-xl font-medium text-white">{tDeposit('quoteResult')}</Text>

                <View className="space-y-3">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youDeposit')}</Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(
                        (
                          parseFloat(originalAmount as string) + parseFloat((fee as string) || '0')
                        ).toString(),
                        sourceCurrency as string
                      )}{' '}
                      {sourceCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />
                  {fee && parseFloat(fee as string) > 0 && (
                    <>
                      <View className="flex-row items-center justify-between">
                        <Text className="text-sm font-normal text-primary-50/70">
                          {tDeposit('commission')}
                        </Text>
                        <Text className="text-base font-semibold text-white">
                          {formatCurrency(fee as string, sourceCurrency as string)} {sourceCurrency}
                        </Text>
                      </View>
                      <View className="h-px w-full bg-separator" />
                    </>
                  )}

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">
                      {tDeposit('totalToReceive')}
                    </Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(convertedAmount as string, targetCurrency as string)} {targetCurrency}
                    </Text>
                  </View>
                  <View className="h-px w-full bg-separator" />

                  {provider === DepositProvider.BRIDGE && (
                    <>
                      <View className="flex-row items-center justify-between">
                        <Text className="text-sm font-normal text-primary-50/70">{tDeposit('method')}</Text>
                        <Text className="text-base font-semibold text-white">
                          {tDeposit('bankTransfer24h')}
                        </Text>
                      </View>
                    </>
                  )}

                  {exchangeRate && (
                    <>
                      <View className="h-px w-full bg-separator" />
                      <View className="flex-row items-center justify-between">
                        <Text className="text-sm font-normal text-primary-50/70">
                          {tDeposit('exchangeRate')}
                        </Text>
                        <Text className="text-base font-semibold text-white">
                          1 {sourceCurrency} = {parseFloat(exchangeRate as string).toFixed(3)}{' '}
                          {targetCurrency}
                        </Text>
                      </View>
                    </>
                  )}

                  {expirationTime && (
                    <>
                      <View className="h-px w-full bg-separator" />
                      <View className="flex-row items-center justify-between">
                        <Text className="text-sm font-normal text-primary-50/70">
                          {tDeposit('quoteExpires')}
                        </Text>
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
              title={acceptQuote.isPending ? tCommon('loading') : tDeposit('addMoney')}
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
