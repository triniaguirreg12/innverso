import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import {
  useAcceptCryptoDepositWithBankAccount,
  useAcceptCryptoDepositWithUrl
} from '@/lib/api/crypto';
import { RelativePathString } from 'expo-router';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const formatCryptoAmount = (amount: number): string => {
  if (amount === 0) return '0';
  if (amount < 0.000001) {
    return amount.toExponential(2);
  }
  if (amount < 1) {
    return amount.toFixed(8).replace(/\.?0+$/, '');
  }
  return amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 8
  });
};

const formatCurrency = (value: string, currency: string): string => {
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

export default function CryptoDepositQuoteResultScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const {
    quoteId,
    amountIn,
    amountOut,
    exchangeRate,
    sourceCurrency,
    targetCurrency,
    symbol,
    name,
    koyweFee,
    networkFee,
    validUntil,
    paymentMethodId
  } = useLocalSearchParams<{
    quoteId?: string;
    amountIn?: string;
    amountOut?: string;
    exchangeRate?: string;
    sourceCurrency?: string;
    targetCurrency?: string;
    symbol?: string;
    name?: string;
    koyweFee?: string;
    networkFee?: string;
    validUntil?: string;
    paymentMethodId?: string;
  }>();

  const acceptWithUrl = useAcceptCryptoDepositWithUrl();
  const acceptWithBankAccount = useAcceptCryptoDepositWithBankAccount();

  const isLoading = acceptWithUrl.isPending || acceptWithBankAccount.isPending;

  const handleConfirm = async () => {
    if (!quoteId || !amountIn || !amountOut || !exchangeRate || !sourceCurrency || !targetCurrency) {
      Alert.alert(tCommon('error'), 'Missing required quote information');
      return;
    }

    if (!koyweFee || !networkFee || !validUntil || !paymentMethodId) {
      Alert.alert(tCommon('error'), 'Missing required quote details');
      return;
    }

    const requestData = {
      sourceCurrency,
      targetCurrency,
      quoteId,
      koyweFee: parseFloat(koyweFee),
      networkFee: parseFloat(networkFee),
      amountIn: parseFloat(amountIn),
      amountOut: parseFloat(amountOut),
      exchangeRate: parseFloat(exchangeRate),
      validUntil,
      paymentMethodId
    };

    try {
      if (sourceCurrency === 'CLP') {
        const response = await acceptWithUrl.mutateAsync(requestData);

        router.push({
          pathname: Screens.CRYPTO_DEPOSIT_WEBVIEW as RelativePathString,
          params: {
            depositUrl: response.url,
            amount: amountIn,
            currency: sourceCurrency,
            targetCurrency: targetCurrency,
            symbol: symbol || '',
            name: name || ''
          }
        });
      } else {
        const response = await acceptWithBankAccount.mutateAsync(requestData);

        router.push({
          pathname: Screens.CRYPTO_DEPOSIT_RECEIPT as RelativePathString,
          params: {
            bankDetails: JSON.stringify(response),
            sourceCurrency: sourceCurrency,
            targetCurrency: targetCurrency,
            symbol: symbol || '',
            name: name || ''
          }
        });
      }
    } catch (error: any) {
      console.error('Error accepting crypto deposit:', error);
      Alert.alert(
        tCommon('error'),
        error.message || tDeposit('failedToAcceptDeposit') || 'Failed to accept deposit'
      );
    }
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('quoteTitle')} />
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
            {name && symbol && (
              <View className="mb-4">
                <Text className="text-center text-xl font-medium text-primary-50">
                  {name} ({symbol})
                </Text>
              </View>
            )}

            <View className="space-y-6">
              <View className="mt-4 rounded-3xl border border-white/20 bg-black/40 p-5">
                <Text className="mb-4 text-xl font-medium text-white">{tDeposit('quoteResult')}</Text>

                <View className="space-y-3">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youDeposit')}</Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(amountIn || '0', sourceCurrency || 'USD')} {sourceCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youReceive')}</Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCryptoAmount(parseFloat(amountOut || '0'))} {targetCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">{tDeposit('exchangeRate')}</Text>
                    <Text className="text-base font-semibold text-white">
                      1 {targetCurrency} = {parseFloat(exchangeRate || '0').toFixed(6)} {sourceCurrency}
                    </Text>
                  </View>
                </View>

                <View className="mt-4 rounded-lg bg-yellow-500/20 p-3">
                  <Text className="text-center text-sm font-medium text-yellow-500">
                    La cotización es válida por 1 minuto
                  </Text>
                </View>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={isLoading ? tCommon('processing') : tDeposit('addMoney')}
              onPress={handleConfirm}
              intent="primary"
              disabled={isLoading}
            />
            {isLoading && (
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

