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
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Currency } from '@/lib/types/deposit';
import { router } from 'expo-router';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WithdrawalQuoteScreen() {
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>('USD');
  const [amount, setAmount] = useState<number>(0);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);

  const handleCurrencySelect = (currency: Currency) => {
    setSelectedCurrency(currency);
    setShowCurrencyPicker(false);
    setAmount(0); // Reset amount when currency changes
  };

  const calculateQuote = () => {
    if (amount <= 0) return;

    let convertedAmount = amount;
    const convertedCurrency = getConvertedCurrency();

    if (selectedCurrency === 'USD') {
      // Converting USD to CLP
      convertedAmount = amount * EXCHANGE_RATE;
    } else {
      // Converting CLP to USD
      convertedAmount = amount / EXCHANGE_RATE;
    }

    router.push({
      pathname: Screens.WITHDRAWAL_QUOTE_RESULT,
      params: {
        originalAmount: amount.toString(),
        convertedAmount: convertedAmount.toString(),
        selectedCurrency,
        convertedCurrency
      }
    });
  };

  const getConvertedCurrency = (): Currency => {
    return selectedCurrency === 'USD' ? 'CLP' : 'USD';
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tWithdrawal('quoteTitle')} />
          <SafeAreaScrollView contentContainerClassName="gap-y-5" className="flex-1 flex-col px-7 pt-4">
            <View className="space-y-6">
              {/* Currency Selector */}
              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">
                  {tWithdrawal('selectCurrency')}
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
                <Text className="mb-2 text-base font-medium text-primary-50">{tWithdrawal('enterAmount')}</Text>
                <View className="items-center">
                  <CurrencyInput
                    value={amount}
                    onChangeValue={setAmount}
                    placeholder="0.00"
                    currency={selectedCurrency}
                    minValue={0}
                    decimalDigits={selectedCurrency === 'CLP' ? 0 : 2}
                  />
                </View>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={tWithdrawal('calculateQuote')}
              onPress={calculateQuote}
              disabled={amount <= 0}
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

