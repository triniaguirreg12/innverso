import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { CurrencyInput } from '@/components/common/CurrencyInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { COUNTRY_CURRENCY_MAP } from '@/constants/deposit';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCreateCryptoDepositQuote } from '@/lib/api/crypto';
import { useCountryCode } from '@/lib/store';
import { RelativePathString } from 'expo-router';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CryptoDepositQuoteScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const countryCode = useCountryCode();
  const { symbol, name } = useLocalSearchParams<{ symbol?: string; name?: string }>();

  const userCurrency = useMemo(() => {
    if (!countryCode) return 'USD';
    return COUNTRY_CURRENCY_MAP[countryCode] || 'USD';
  }, [countryCode]);

  const [amount, setAmount] = useState<number>(0);

  const createQuote = useCreateCryptoDepositQuote();

  const calculateQuote = async () => {
    if (amount <= 0) return;

    try {
      if (!countryCode) {
        Alert.alert('Error', 'User country not found. Please try logging in again.');
        return;
      }

      if (!symbol) {
        Alert.alert('Error', 'Cryptocurrency symbol not found.');
        return;
      }

      const quoteResponse = await createQuote.mutateAsync({
        sourceCurrency: userCurrency,
        targetCurrency: symbol,
        sourceAmount: amount
      });

      router.push({
        pathname: Screens.CRYPTO_DEPOSIT_QUOTE_RESULT as RelativePathString,
        params: {
          quoteId: quoteResponse.quoteId,
          amountIn: amount.toString(),
          amountOut: quoteResponse.amountOut.toString(),
          exchangeRate: quoteResponse.exchangeRate.toString(),
          sourceCurrency: userCurrency,
          targetCurrency: symbol,
          symbol: symbol,
          name: name || '',
          koyweFee: quoteResponse.koyweFee.toString(),
          networkFee: quoteResponse.networkFee.toString(),
          validUntil: quoteResponse.validUntil,
          paymentMethodId: quoteResponse.paymentMethodId || ''
        }
      });
    } catch (error: any) {
      console.error('Failed to create quote:', error);
      Alert.alert('Error', error.message || 'Failed to create crypto deposit quote. Please try again.');
    }
  };

  const decimalDigits = userCurrency === 'CLP' ? 0 : 2;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('quoteTitle')} />
          <SafeAreaScrollView contentContainerClassName="gap-y-5" className="flex-1 flex-col px-7 pt-4">
            {name && symbol && (
              <View className="mb-2">
                <Text className="text-center text-xl font-medium text-primary-50">
                  {name} ({symbol})
                </Text>
              </View>
            )}

            <View className="space-y-6">
              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">{tDeposit('enterAmount')}</Text>
                <View className="items-center">
                  <CurrencyInput
                    value={amount}
                    onChangeValue={setAmount}
                    placeholder="0.00"
                    currency={userCurrency}
                    minValue={0}
                    decimalDigits={decimalDigits}
                  />
                </View>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={createQuote.isPending ? 'Loading...' : tDeposit('calculateQuote')}
              onPress={calculateQuote}
              disabled={amount <= 0 || createQuote.isPending}
            />
            {createQuote.isPending && (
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

