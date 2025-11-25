import background from '@/assets/images/background-2.png';
import DownArrowIcon from '@/assets/svg/down-arrow.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { CurrencyInput } from '@/components/common/CurrencyInput';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { AVAILABLE_CURRENCIES, COUNTRY_CURRENCY_MAP } from '@/constants/deposit';
import { dSizeX1_25 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCalculateWithdrawalFee, useGetAvailableBanks } from '@/lib/api/withdrawal';
import {
  detectWithdrawalProvider,
  getCurrencyForCountry,
  getSupportedWithdrawalCurrencies,
  isKoyweWithdrawalSupported,
  validateWithdrawalAmount
} from '@/lib/services/withdrawal';
import { WithdrawalTransferMethod } from '@/lib/types/withdrawal';
import { authActions, useCurrentBalance } from '@/lib/store';
import { BankAccount, BankAccountType } from '@/lib/types/withdrawal';
import { router } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type WithdrawalCurrency = 'USD' | 'CLP' | 'COP' | 'PEN' | 'ARS' | 'MXN';

export default function WithdrawalQuoteScreen() {
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);
  const countryCode = authActions.getCountryCode() || 'CL';
  const currentBalance = useCurrentBalance();

  const [selectedCurrency, setSelectedCurrency] = useState<WithdrawalCurrency>('USD');
  const [amount, setAmount] = useState<number>(0);
  const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
  const [showBankPicker, setShowBankPicker] = useState(false);
  const [selectedBank, setSelectedBank] = useState<BankAccount | null>(null);

  // Fetch available banks
  const { data: banks, isLoading: loadingBanks } = useGetAvailableBanks();
  const calculateFeeMutation = useCalculateWithdrawalFee();

  const userCurrency = useMemo(() => {
    if (!countryCode) return 'USD';
    return COUNTRY_CURRENCY_MAP[countryCode] || 'USD';
  }, [countryCode]);

  // Get supported currencies for the user's country
  const supportedCurrencies = useMemo(() => {
    const currencies = AVAILABLE_CURRENCIES.filter(c => c.code === 'USD' || c.code === userCurrency);
    // If user currency is USD, just show USD once
    return currencies.length === 1 ? currencies : currencies;
  }, [userCurrency]);

  useEffect(() => {
    // Auto-select first bank if available
    if (banks && banks.length > 0 && !selectedBank) {
      setSelectedBank(banks[0]);
    }
  }, [banks]);

  const handleCurrencySelect = (currency: WithdrawalCurrency) => {
    setSelectedCurrency(currency);
    setShowCurrencyPicker(false);
    setAmount(0); // Reset amount when currency changes
  };

  const handleBankSelect = (bank: BankAccount) => {
    setSelectedBank(bank);
    setShowBankPicker(false);
  };

  const calculateQuote = async () => {
    if (amount <= 0) {
      Alert.alert(tWithdrawal('error'), tWithdrawal('enterValidAmount'));
      return;
    }

    if (!selectedBank) {
      Alert.alert(tWithdrawal('error'), tWithdrawal('selectBankAccount'));
      return;
    }

    // Validate amount
    const validation = validateWithdrawalAmount(amount, countryCode, selectedCurrency);
    if (!validation.isValid) {
      Alert.alert(tWithdrawal('error'), validation.error);
      return;
    }

    // Check balance
    if (selectedCurrency === 'USD' && amount > currentBalance) {
      Alert.alert(tWithdrawal('error'), tWithdrawal('insufficientBalance'));
      return;
    }

    const targetCurrency = userCurrency;

    // Determine transfer method based on country and currency
    // Default to bank-transfer for wire transfers
    // For US with USD, it could be bridge or bank-transfer (determined later)
    // For Koywe countries, it's bank-transfer or usdBankTransfer
    let transferMethod: WithdrawalTransferMethod = 'bank-transfer';
    if (countryCode === 'US' && selectedCurrency === 'USD') {
      // US users with USD - could be bridge or bank-transfer
      // For now, default to bank-transfer (will be validated in quote-result)
      transferMethod = 'bank-transfer';
    } else if (isKoyweWithdrawalSupported(countryCode)) {
      // Koywe countries: CL, CO, PE, AR
      if (selectedCurrency === 'USD') {
        transferMethod = 'usdBankTransfer';
      } else {
        transferMethod = 'bank-transfer';
      }
    }

    try {
      const result = await calculateFeeMutation.mutateAsync({
        sourceAmount: selectedCurrency === 'USD' ? amount : undefined,
        targetAmount: selectedCurrency !== 'USD' ? amount : undefined,
        sourceCurrency: 'USD',
        targetCurrency: selectedCurrency,
        funds_transfer_type: 'wire',
        bank_account_id: selectedBank.id,
        bank_account_type: (selectedBank.bank_account_type || 'checking') as BankAccountType
      });
      console.log('DAVOLOG result', result);

      // Navigate to result screen with the quote data
      router.push({
        pathname: Screens.WITHDRAWAL_QUOTE_RESULT,
        params: {
          amount_usd: result.amount_usd.toString(),
          amount_local: result.amount.toString(),
          fee: result.fee.toString(),
          rate: result.rate.toString(),
          sourceCurrency: 'USD',
          selectedCurrency,
          targetCurrency,
          bankId: selectedBank.id.toString(),
          bankName: selectedBank.bank_account_name,
          bankAccountType: selectedBank.bank_account_type,
          quoteInfo: JSON.stringify(result.quoteInfo),
          transferMethod,
          ...(result.unsignedTransaction && { unsignedTransaction: result.unsignedTransaction })
        }
      });
    } catch (error) {
      Alert.alert(tWithdrawal('error'), tWithdrawal('failedToCalculateFee'));
    }
  };

  const getCurrencyName = (code: WithdrawalCurrency): string => {
    const names: Record<WithdrawalCurrency, string> = {
      USD: 'US Dollar',
      CLP: 'Chilean Peso',
      COP: 'Colombian Peso',
      PEN: 'Peruvian Sol',
      ARS: 'Argentine Peso',
      MXN: 'Mexican Peso'
    };
    return names[code];
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tWithdrawal('quoteTitle')} />
          <SafeAreaScrollView contentContainerClassName="gap-y-5" className="flex-1 flex-col px-7 pt-4">
            <View className="space-y-6">
              {/* Bank Account Selector */}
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

                    {/* Add Bank Account Button */}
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

                {showCurrencyPicker && supportedCurrencies.length > 1 && (
                  <View className="mt-2 space-y-2 rounded-2xl bg-secondary-gray p-2">
                    {supportedCurrencies.map(currency => (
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
                <Text className="mb-2 text-base font-medium text-primary-50">
                  {tWithdrawal('enterAmount')}
                </Text>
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
                <Text className="mt-2 text-sm font-normal text-primary-50/50">
                  {tWithdrawal('availableBalance') || 'Available'}: ${currentBalance.toFixed(2)} USD
                </Text>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={tWithdrawal('calculateQuote')}
              onPress={calculateQuote}
              disabled={amount <= 0 || !selectedBank || calculateFeeMutation.isPending}
              loading={calculateFeeMutation.isPending}
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
