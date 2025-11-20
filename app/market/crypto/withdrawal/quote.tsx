import background from '@/assets/images/background-2.png';
import DownArrowIcon from '@/assets/svg/down-arrow.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { COUNTRY_CURRENCY_MAP } from '@/constants/deposit';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useGetAvailableBanks } from '@/lib/api/withdrawal';
import { useCreateCryptoWithdrawalQuote, useCryptoBalances } from '@/lib/api/crypto';
import { useCountryCode } from '@/lib/store';
import { BankAccount } from '@/lib/types/withdrawal';
import { RelativePathString } from 'expo-router';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CryptoWithdrawalQuoteScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);
  const countryCode = useCountryCode();
  const { symbol, name, decimals } = useLocalSearchParams<{ symbol?: string; name?: string; decimals?: string }>();

  const userCurrency = useMemo(() => {
    if (!countryCode) return 'USD';
    return COUNTRY_CURRENCY_MAP[countryCode] || 'USD';
  }, [countryCode]);

  const cryptoDecimals = useMemo(() => {
    if (!decimals) return 8;
    const parsed = parseInt(decimals, 10);
    return isNaN(parsed) ? 8 : parsed;
  }, [decimals]);

  const { data: balancesData } = useCryptoBalances();
  
  const cryptoBalance = useMemo(() => {
    if (!balancesData?.balances || !symbol) return null;
    return balancesData.balances.find(b => b.symbol === symbol);
  }, [balancesData, symbol]);

  const formatBalance = useCallback((balance: number, decimals: number): string => {
    const formatted = balance.toFixed(decimals);
    const withoutTrailingZeros = formatted.replace(/\.?0+$/, '');
    const numberValue = parseFloat(withoutTrailingZeros);
    
    if (numberValue % 1 === 0) {
      return numberValue.toLocaleString('en-US');
    }
    
    const parts = withoutTrailingZeros.split('.');
    const integerPart = parseFloat(parts[0] || '0').toLocaleString('en-US');
    const decimalPart = parts[1] || '';
    
    return `${integerPart}.${decimalPart}`;
  }, []);

  const [amount, setAmount] = useState<number>(0);
  const [displayValue, setDisplayValue] = useState<string>('');
  const [selectedBank, setSelectedBank] = useState<BankAccount | null>(null);
  const [showBankPicker, setShowBankPicker] = useState<boolean>(false);
  const textInputRef = useRef<TextInput>(null);

  const { data: banks, isLoading: loadingBanks } = useGetAvailableBanks();
  const createQuote = useCreateCryptoWithdrawalQuote();

  const formatDisplayValue = useCallback(
    (value: number): string => {
      if (value === 0) return '0';
      const valueStr = value.toString();
      if (valueStr.includes('e') || valueStr.includes('E')) {
        return value.toExponential(2);
      }
      return valueStr.replace(/\.?0+$/, '');
    },
    []
  );

  const handleTextChange = useCallback(
    (text: string) => {
      const cleaned = text.replace(/[^0-9.]/g, '');
      const parts = cleaned.split('.');
      
      if (parts.length > 2) {
        return;
      }

      if (parts[1] && parts[1].length > cryptoDecimals) {
        return;
      }

      setDisplayValue(cleaned);
      
      if (cleaned === '' || cleaned === '.') {
        setAmount(0);
        return;
      }

      const numValue = parseFloat(cleaned);
      if (!isNaN(numValue) && numValue >= 0) {
        setAmount(numValue);
      }
    },
    [cryptoDecimals]
  );

  const handleFocus = useCallback(() => {
    textInputRef.current?.focus();
  }, []);

  const handleBlur = useCallback(() => {
    if (amount === 0) {
      setDisplayValue('0');
    } else {
      setDisplayValue(formatDisplayValue(amount));
    }
  }, [amount, formatDisplayValue]);

  useEffect(() => {
    if (banks && banks.length > 0 && !selectedBank) {
      setSelectedBank(banks[0]);
    }
  }, [banks, selectedBank]);

  const handleBankSelect = (bank: BankAccount) => {
    setSelectedBank(bank);
    setShowBankPicker(false);
  };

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
        sourceCurrency: symbol,
        targetCurrency: userCurrency,
        sourceAmount: amount
      });

      if (!selectedBank) {
        Alert.alert('Error', 'Please select a bank account');
        return;
      }

      router.push({
        pathname: Screens.CRYPTO_WITHDRAWAL_QUOTE_RESULT as RelativePathString,
        params: {
          quoteId: quoteResponse.quoteId,
          amountIn: amount.toString(),
          amountOut: quoteResponse.amountOut.toString(),
          exchangeRate: quoteResponse.exchangeRate.toString(),
          sourceCurrency: symbol,
          targetCurrency: userCurrency,
          symbol: symbol,
          name: name || '',
          koyweFee: quoteResponse.koyweFee.toString(),
          networkFee: quoteResponse.networkFee.toString(),
          validUntil: quoteResponse.validUntil,
          paymentMethodId: quoteResponse.paymentMethodId || '',
          bankAccountId: selectedBank.id.toString()
        }
      });
    } catch (error: any) {
      console.error('Failed to create quote:', error);
      Alert.alert('Error', error.message || 'Failed to create crypto withdrawal quote. Please try again.');
    }
  };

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
                <Text className="mb-2 text-base font-medium text-primary-50">
                  {tWithdrawal('selectBankAccount') || 'Select Bank Account'}
                </Text>
                {loadingBanks ? (
                  <View className="flex-row items-center justify-center rounded-full bg-secondary-gray px-4 py-4">
                    <ActivityIndicator size="small" color={ComponentColors.primary[50]} />
                  </View>
                ) : banks && banks.length > 0 ? (
                  <>
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => setShowBankPicker(!showBankPicker)}
                      className="flex-row items-center justify-between rounded-full bg-secondary-gray px-4 py-4"
                    >
                      <View className="flex-1">
                        <Text className="text-base font-normal text-primary-50">
                          {selectedBank?.bank_account_alias || selectedBank?.bank_account_name}
                        </Text>
                        <Text className="text-sm font-normal text-primary-50/50">
                          ****{selectedBank?.bank_account_number.slice(-4)}
                        </Text>
                      </View>
                      <DownArrowIcon
                        width={dSizeX1_25}
                        height={dSizeX1_25}
                        color={ComponentColors.primary[50]}
                      />
                    </Pressable>

                    {showBankPicker && (
                      <View className="mt-2 space-y-2 rounded-2xl bg-secondary-gray p-2">
                        {banks.map(bank => (
                          <Pressable
                            key={bank.id}
                            accessibilityRole="button"
                            onPress={() => handleBankSelect(bank)}
                            className="rounded-xl px-4 py-3"
                            style={{
                              backgroundColor:
                                selectedBank?.id === bank.id
                                  ? ComponentColors.primary[50] + '20'
                                  : 'transparent'
                            }}
                          >
                            <Text
                              className="text-base font-normal"
                              style={{
                                color:
                                  selectedBank?.id === bank.id
                                    ? ComponentColors.primary[50]
                                    : ComponentColors.primary[50] + 'CC'
                              }}
                            >
                              {bank.bank_account_alias || bank.bank_account_name}
                            </Text>
                            <Text
                              className="text-sm font-normal"
                              style={{
                                color: ComponentColors.primary[50] + '80'
                              }}
                            >
                              ****{bank.bank_account_number.slice(-4)}
                            </Text>
                          </Pressable>
                        ))}
                      </View>
                    )}

                    <Pressable
                      accessibilityRole="button"
                      onPress={() => router.push(Screens.WITHDRAWAL_SELECT_INSTITUTION)}
                      className="mt-3"
                    >
                      <Text className="text-center text-base font-semibold text-primary-50">
                        + {tWithdrawal('addBankAccount')}
                      </Text>
                    </Pressable>
                  </>
                ) : (
                  <View>
                    <Text className="mb-3 text-sm font-normal text-primary-50/70">
                      {tWithdrawal('noBankAccounts')}
                    </Text>
                    <Button
                      title={tWithdrawal('addBankAccount')}
                      onPress={() => router.push(Screens.WITHDRAWAL_SELECT_INSTITUTION)}
                      intent="secondary"
                    />
                  </View>
                )}
              </View>

              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">{tDeposit('enterAmount')}</Text>
                <View className="items-center">
                  <TouchableOpacity
                    activeOpacity={1}
                    onPress={handleFocus}
                    className="w-full px-4 py-3"
                  >
                    <View className="flex-row items-center justify-center">
                      <TextInput
                        ref={textInputRef}
                        value={displayValue}
                        onChangeText={handleTextChange}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        placeholder="0"
                        placeholderTextColor={ComponentColors.inputPlaceholder}
                        className="text-center text-4xl font-semibold text-primary-50"
                        style={{ color: ComponentColors.primary[50] }}
                        keyboardType="decimal-pad"
                        returnKeyType="done"
                        maxLength={20}
                      />
                      {symbol && (
                        <Text className="ml-3 text-4xl font-medium text-primary-50">{symbol}</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                </View>
                {cryptoBalance && (
                  <View className="mt-2">
                    <Text className="text-center text-sm font-normal text-primary-50/70">
                      Balance disponible: {formatBalance(cryptoBalance.balance, cryptoBalance.decimals)} {symbol}
                    </Text>
                  </View>
                )}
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

