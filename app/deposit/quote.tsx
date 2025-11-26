import background from '@/assets/images/background-2.png';
import DownArrowIcon from '@/assets/svg/down-arrow.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { CurrencyInput } from '@/components/common/CurrencyInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { AVAILABLE_CURRENCIES, COUNTRY_CURRENCY_MAP, MINIMUM_DEPOSIT_AMOUNTS } from '@/constants/deposit';
import { DepositProvider } from '@/constants/deposit';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useBridgeKYCStatus, useBridgeTermsOfServiceUrl, useCreateDepositQuote } from '@/lib/api/deposit';
import { getKoywePaymentMethod } from '@/lib/services/deposit';
import { useCountryCode } from '@/lib/store';
import { Currency } from '@/lib/types/deposit';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositQuoteScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const countryCode = useCountryCode();
  const { provider, methodType } = useLocalSearchParams<{ provider?: string; methodType?: string }>();

  const userCurrency = useMemo(() => {
    if (!countryCode) return 'USD';
    return COUNTRY_CURRENCY_MAP[countryCode] || 'USD';
  }, [countryCode]);

  // Only show user's currency and USD
  const availableCurrencies = useMemo(() => {
    const currencies = AVAILABLE_CURRENCIES.filter(c => c.code === 'USD' || c.code === userCurrency);
    // If user currency is USD, just show USD once
    return currencies.length === 1 ? currencies : currencies;
  }, [userCurrency]);

  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(userCurrency);
  const [amount, setAmount] = useState<number>(0);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState<boolean>(false);
  const [shouldCheckBridgeKYC, setShouldCheckBridgeKYC] = useState<boolean>(false);

  const createQuote = useCreateDepositQuote();
  const isBridgeProvider = provider === DepositProvider.BRIDGE;

  // Bridge-specific hooks - enabled when user submits amount for Bridge
  const bridgeKYCStatus = useBridgeKYCStatus(isBridgeProvider && shouldCheckBridgeKYC);
  const bridgeTermsUrl = useBridgeTermsOfServiceUrl(
    isBridgeProvider && shouldCheckBridgeKYC && bridgeKYCStatus.isSuccess
  );

  // Clear error when amount changes after validation attempt
  const handleAmountChange = (newAmount: number) => {
    setErrorMessage('');
    setAmount(newAmount);
  };

  const handleCurrencySelect = (currency: Currency) => {
    setSelectedCurrency(currency);
    setShowCurrencyPicker(false);
    setAmount(0); // Reset amount when currency changes
    setErrorMessage(''); // Clear error when currency changes
    setHasAttemptedSubmit(false); // Reset validation attempt flag
  };

  const calculateQuote = async () => {
    if (amount <= 0) return;

    setHasAttemptedSubmit(true);

    // Check minimum amount for selected currency
    const minimumAmount = MINIMUM_DEPOSIT_AMOUNTS[selectedCurrency];
    if (amount < minimumAmount) {
      setErrorMessage(
        tDeposit('minimumAmountError', {
          amount: minimumAmount.toLocaleString('es-ES', {
            minimumFractionDigits: selectedCurrency === 'CLP' ? 0 : 2,
            maximumFractionDigits: selectedCurrency === 'CLP' ? 0 : 2
          }),
          currency: selectedCurrency
        })
      );
      return;
    }

    setErrorMessage(''); // Clear error if validation passes

    try {
      if (!countryCode) {
        Alert.alert(tCommon('error'), tDeposit('userCountryNotFound'));
        return;
      }

      // Handle Bridge provider differently - no quote creation needed
      if (isBridgeProvider) {
        // For Bridge, skip quote creation and go directly to KYC check
        setShouldCheckBridgeKYC(true);
        return; // The useEffect will handle navigation after KYC check and URL fetch
      }

      // Handle Koywe provider (existing flow)
      const koyweMethod = getKoywePaymentMethod(countryCode);

      if (!koyweMethod) {
        Alert.alert(tCommon('error'), tDeposit('depositNotSupportedForCountry'));
        return;
      }

      // Determine source and target based on selected currency
      const isUSDSelected = selectedCurrency === 'USD';

      const quoteData = await createQuote.mutateAsync({
        sourceCurrency: isUSDSelected ? 'USD' : selectedCurrency,
        targetCurrency: isUSDSelected ? selectedCurrency : 'USD',
        type: 'bank-transfer',
        ...(isUSDSelected
          ? { targetAmount: amount } // User enters USD, wants CLP
          : { sourceAmount: amount }), // User enters CLP, wants USD
        method: koyweMethod
      });

      // Navigate to result screen with quote data
      router.push({
        pathname: Screens.DEPOSIT_QUOTE_RESULT,
        params: {
          quoteId: quoteData.quoteId.toString(),
          originalAmount: quoteData.amountInCurrency.toString(),
          convertedAmount: quoteData.amountInUsd.toString(),
          sourceCurrency: quoteData.currency,
          targetCurrency: 'USD',
          exchangeRate: quoteData.exchangeRate.toString(),
          fee: quoteData.fee.toString(),
          expirationTime: quoteData.expirationTime.toString(),
          provider: provider || '',
          methodType: methodType || ''
        }
      });
    } catch (error: any) {
      console.error('Failed to create quote:', error);
      Alert.alert(tCommon('error'), error.message);
      setShouldCheckBridgeKYC(false); // Reset on error
    }
  };

  // Handle Bridge flow: Check KYC and get URL, then navigate to webview
  useEffect(() => {
    if (!isBridgeProvider || !shouldCheckBridgeKYC) return;

    // Wait for KYC status check
    if (bridgeKYCStatus.isLoading) return;

    // If KYC check failed, show error
    if (bridgeKYCStatus.isError) {
      console.error('[BRIDGE] KYC status check failed:', bridgeKYCStatus.error);
      Alert.alert(tCommon('error'), tDeposit('failedToCheckKycStatus'));
      setShouldCheckBridgeKYC(false);
      return;
    }

    // Wait for terms URL fetch
    if (bridgeTermsUrl.isLoading) return;

    // If terms URL fetch failed, show error
    if (bridgeTermsUrl.isError) {
      console.error('[BRIDGE] Terms URL fetch failed:', bridgeTermsUrl.error);
      Alert.alert(tCommon('error'), tDeposit('failedToGetBridgeTermsUrl'));
      setShouldCheckBridgeKYC(false);
      return;
    }

    // Both checks succeeded, navigate to webview
    if (bridgeKYCStatus.isSuccess && bridgeTermsUrl.isSuccess && bridgeTermsUrl.data?.url) {
      console.log('[BRIDGE] Navigating to webview with URL:', bridgeTermsUrl.data.url);
      router.push({
        pathname: Screens.DEPOSIT_BRIDGE_WEBVIEW,
        params: {
          depositUrl: bridgeTermsUrl.data.url,
          amount: amount.toString(),
          currency: selectedCurrency
        }
      });
      // Reset state
      setShouldCheckBridgeKYC(false);
    }
  }, [
    isBridgeProvider,
    shouldCheckBridgeKYC,
    bridgeKYCStatus.isLoading,
    bridgeKYCStatus.isSuccess,
    bridgeKYCStatus.isError,
    bridgeTermsUrl.isLoading,
    bridgeTermsUrl.isSuccess,
    bridgeTermsUrl.isError,
    bridgeTermsUrl.data,
    amount,
    selectedCurrency
  ]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('quoteTitle')} />
          <SafeAreaScrollView contentContainerClassName="gap-y-5" className="flex-1 flex-col px-7 pt-4">
            <View className="space-y-6">
              {/* Currency Selector */}
              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">
                  {tDeposit('selectCurrency')}
                </Text>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setShowCurrencyPicker(!showCurrencyPicker)}
                  className="flex-row items-center justify-between rounded-full bg-secondary-gray px-4 py-4"
                >
                  <Text className="text-base font-normal text-primary-50">
                    {AVAILABLE_CURRENCIES.find(c => c.code === selectedCurrency)?.name} ({selectedCurrency})
                  </Text>
                  <DownArrowIcon width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.primary[50]} />
                </Pressable>

                {showCurrencyPicker && availableCurrencies.length > 1 && (
                  <View className="mt-2 space-y-2 rounded-2xl bg-secondary-gray p-2">
                    {availableCurrencies.map(currency => (
                      <Pressable
                        key={currency.code}
                        accessibilityRole="button"
                        onPress={() => handleCurrencySelect(currency.code)}
                        className="rounded-xl px-4 py-3"
                        style={{
                          backgroundColor:
                            selectedCurrency === currency.code
                              ? ComponentColors.primary[50] + '20'
                              : 'transparent'
                        }}
                      >
                        <Text
                          className="text-base font-normal"
                          style={{
                            color:
                              selectedCurrency === currency.code
                                ? ComponentColors.primary[50]
                                : ComponentColors.primary[50] + 'CC'
                          }}
                        >
                          {currency.name} ({currency.code})
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>

              {/* Amount Input */}
              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">{tDeposit('enterAmount')}</Text>
                <View className="items-center">
                  <CurrencyInput
                    value={amount}
                    onChangeValue={handleAmountChange}
                    placeholder="0.00"
                    currency={selectedCurrency}
                    minValue={0}
                    decimalDigits={selectedCurrency === 'CLP' ? 0 : 2}
                    error={errorMessage}
                    showError={!!errorMessage}
                  />
                </View>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={
                createQuote.isPending || bridgeKYCStatus.isLoading || bridgeTermsUrl.isLoading
                  ? 'Loading...'
                  : tDeposit('calculateQuote')
              }
              onPress={calculateQuote}
              disabled={
                amount <= 0 || createQuote.isPending || bridgeKYCStatus.isLoading || bridgeTermsUrl.isLoading
              }
            />
            {(createQuote.isPending || bridgeKYCStatus.isLoading || bridgeTermsUrl.isLoading) && (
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
