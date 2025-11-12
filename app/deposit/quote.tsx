import background from '@/assets/images/background-2.png';
import DownArrowIcon from '@/assets/svg/down-arrow.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { CurrencyInput } from '@/components/common/CurrencyInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { AVAILABLE_CURRENCIES, EXCHANGE_RATE } from '@/constants/deposit';
import { dSizeX1_25 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Currency, DepositQuote } from '@/lib/types/deposit';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositQuoteScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USD');
  const [amount, setAmount] = useState<number>(0);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [quote, setQuote] = useState<DepositQuote | null>(null);

  const handleCurrencySelect = (currency: Currency) => {
    setSelectedCurrency(currency);
    setShowCurrencyPicker(false);
    setQuote(null); // Reset quote when currency changes
  };

  const calculateQuote = () => {
    if (amount <= 0) return;

    let convertedAmount = amount;
    if (selectedCurrency === 'USD') {
      // Converting USD to CLP
      convertedAmount = amount * EXCHANGE_RATE;
    } else {
      // Converting CLP to USD
      convertedAmount = amount / EXCHANGE_RATE;
    }

    setQuote({
      originalAmount: amount,
      convertedAmount
    });
  };

  const formatCurrency = (value: number, currency: Currency) => {
    if (currency === 'CLP') {
      return value.toLocaleString('es-CL', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
    }
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const getConvertedCurrency = (): Currency => {
    return selectedCurrency === 'USD' ? 'CLP' : 'USD';
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('quoteTitle')} />
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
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

                {showCurrencyPicker && (
                  <View className="mt-2 space-y-2 rounded-2xl bg-secondary-gray p-2">
                    {AVAILABLE_CURRENCIES.map(currency => (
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
                <View className="rounded-3xl bg-secondary-gray">
                  <CurrencyInput
                    value={amount}
                    onChangeValue={value => {
                      setAmount(value);
                      setQuote(null); // Reset quote when amount changes
                    }}
                    currency={selectedCurrency}
                    decimalDigits={selectedCurrency === 'CLP' ? 0 : 2}
                  />
                </View>
              </View>

              {/* Calculate Quote Button */}
              <Button
                title={tDeposit('calculateQuote')}
                onPress={calculateQuote}
                disabled={amount <= 0}
                intent="primary"
                size="lg"
                width="full"
              />

              {/* Quote Result */}
              {quote && (
                <View className="mt-4 rounded-3xl border border-white/20 bg-black/40 p-5">
                  <Text className="mb-4 text-xl font-medium text-white">{tDeposit('quoteResult')}</Text>

                  <View className="space-y-3">
                    <View className="flex-row items-center justify-between">
                      <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youDeposit')}</Text>
                      <Text className="text-base font-semibold text-white">
                        {formatCurrency(quote.originalAmount, selectedCurrency)} {selectedCurrency}
                      </Text>
                    </View>

                    <View className="h-px w-full bg-separator" />

                    <View className="flex-row items-center justify-between">
                      <Text className="text-sm font-normal text-primary-50/70">{tDeposit('youReceive')}</Text>
                      <Text className="text-base font-semibold text-white">
                        {formatCurrency(quote.convertedAmount, getConvertedCurrency())}{' '}
                        {getConvertedCurrency()}
                      </Text>
                    </View>

                    <View className="h-px w-full bg-separator" />

                    <View className="flex-row items-center justify-between">
                      <Text className="text-sm font-normal text-primary-50/70">{tDeposit('exchangeRate')}</Text>
                      <Text className="text-base font-semibold text-white">
                        1 USD = {EXCHANGE_RATE.toLocaleString()} CLP
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </View>
          </SafeAreaScrollView>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

