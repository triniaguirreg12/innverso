import background from '@/assets/images/background-2.png';
import BankIcon from '@/assets/svg/bank.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX2_5 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useAddBankAccount } from '@/lib/api/withdrawal';
import { authActions } from '@/lib/store';
import { BankAccountType } from '@/lib/types/withdrawal';
import { cx } from 'class-variance-authority';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AddBankAccountScreen() {
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);
  const params = useLocalSearchParams();
  const countryCode = authActions.getCountryCode() || 'CL';

  const institutionCode = params.institutionCode as string | undefined;
  const institutionName = params.institutionName as string | undefined;

  const [accountType, setAccountType] = useState<BankAccountType>('CHECKING');
  const [accountNumber, setAccountNumber] = useState('');
  const [accountAlias, setAccountAlias] = useState('');
  const [routingNumber, setRoutingNumber] = useState('');
  const [accountNumberError, setAccountNumberError] = useState<string | null>(null);
  const [accountAliasError, setAccountAliasError] = useState<string | null>(null);
  const [routingNumberError, setRoutingNumberError] = useState<string | null>(null);

  const addBankMutation = useAddBankAccount();

  // Validation functions
  const validateAccountNumber = useCallback(
    (value: string) => {
      if (!value) {
        setAccountNumberError(null);
        return false;
      }

      const isNumeric = /^[0-9]+$/.test(value);

      if (!isNumeric) {
        setAccountNumberError(tWithdrawal('accountNumberMustBeNumeric'));
        return false;
      }

      switch (countryCode) {
        case 'PE':
          if (value.length !== 20) {
            setAccountNumberError(tWithdrawal('accountNumberInvalidLength'));
            return false;
          }
          break;
        case 'AR':
          if (value.length !== 22) {
            setAccountNumberError(tWithdrawal('accountNumberInvalidLengthAr'));
            return false;
          }
          break;
        case 'MX':
          if (value.length !== 18) {
            setAccountNumberError(tWithdrawal('accountNumberInvalidLengthMx'));
            return false;
          }
          break;
        default:
          if (value.length < 8) {
            setAccountNumberError(tWithdrawal('accountNumberTooShort'));
            return false;
          }
          break;
      }

      setAccountNumberError(null);
      return true;
    },
    [countryCode, tWithdrawal]
  );

  const validateAccountAlias = useCallback(
    (value: string) => {
      // Alias is optional for some countries
      if (countryCode === 'CO' || !value) {
        setAccountAliasError(null);
        return true;
      }

      if (value.length < 6 || value.length > 22) {
        setAccountAliasError(tWithdrawal('accountAliasTooShort'));
        return false;
      }

      setAccountAliasError(null);
      return true;
    },
    [countryCode, tWithdrawal]
  );

  const validateRoutingNumber = useCallback(
    (value: string) => {
      if (countryCode !== 'US' || !value) {
        setRoutingNumberError(null);
        return true;
      }

      if (value.length < 8) {
        setRoutingNumberError(tWithdrawal('routingNumberTooShort'));
        return false;
      }

      setRoutingNumberError(null);
      return true;
    },
    [countryCode, tWithdrawal]
  );

  const handleAccountNumberChange = useCallback(
    (value: string) => {
      setAccountNumber(value);
      validateAccountNumber(value);
    },
    [validateAccountNumber]
  );

  const handleAccountAliasChange = useCallback(
    (value: string) => {
      setAccountAlias(value);
      validateAccountAlias(value);
    },
    [validateAccountAlias]
  );

  const handleRoutingNumberChange = useCallback(
    (value: string) => {
      setRoutingNumber(value);
      validateRoutingNumber(value);
    },
    [validateRoutingNumber]
  );

  const canAddBankAccount = useCallback(() => {
    const hasValidAccountNumber = accountNumber && !accountNumberError;
    const hasValidAlias = countryCode === 'CO' || !accountAliasError;
    const hasValidRouting = countryCode !== 'US' || (routingNumber && !routingNumberError);

    return hasValidAccountNumber && hasValidAlias && hasValidRouting;
  }, [accountNumber, accountNumberError, accountAliasError, routingNumberError, countryCode, routingNumber]);

  const handleAddBankAccount = async () => {
    if (!canAddBankAccount()) return;

    try {
      console.log('request', {
        bank_account_name: institutionName || accountAlias || 'My Account',
        bank_account_number: accountNumber,
        bank_account_alias: accountAlias || undefined,
        bank_code: institutionCode,
        provider: 'koywe',
        bank_account_type: accountType,
        routing_number: routingNumber || undefined,
        partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });
      
      await addBankMutation.mutateAsync({
        bank_account_name: institutionName || accountAlias || 'My Account',
        bank_account_number: accountNumber,
        bank_account_alias: accountAlias || undefined,
        bank_code: institutionCode,
        provider: 'koywe',
        bank_account_type: accountType,
        routing_number: routingNumber || undefined,
        partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      Alert.alert(tWithdrawal('addBankAccount'), tWithdrawal('bankAccountAddedSuccessfully'), [
        {
          text: 'OK',
          onPress: () => router.back()
        }
      ]);
    } catch (error: any) {
      console.error('Failed to add bank account:', error);
      Alert.alert(tWithdrawal('error'), error.message || tWithdrawal('failedToAddBankAccount'));
    }
  };

  const getAccountNumberLabel = () => {
    switch (countryCode) {
      case 'MX':
        return tWithdrawal('accountNumberClabe');
      case 'AR':
        return tWithdrawal('accountNumberCbu');
      default:
        return tWithdrawal('accountNumber');
    }
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tWithdrawal('addBankAccountTitle')} />

          <SafeAreaScrollView contentContainerClassName="gap-y-4 px-7 pt-4" className="flex-1">
            {/* Selected Institution */}
            {institutionName && (
              <View className="flex-row items-center rounded-2xl bg-secondary-gray px-4 py-4">
                <View
                  className="items-center justify-center rounded-full"
                  style={{
                    width: dSizeX2_5,
                    height: dSizeX2_5,
                    backgroundColor: ComponentColors.primary[50] + '20'
                  }}
                >
                  <BankIcon width={24} height={24} color={ComponentColors.primary[50]} />
                </View>
                <Text className="ml-3 flex-1 text-base font-medium text-primary-50">{institutionName}</Text>
              </View>
            )}

            {/* Account Type Selector */}
            <View>
              <Text className="mb-2 text-base font-medium text-primary-50">{tWithdrawal('accountType')}</Text>

              <View className="flex-row gap-x-3">
                {/* Checking */}
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setAccountType('CHECKING')}
                  className={cx(
                    'h-12 flex-1 items-center justify-center rounded-full border',
                    accountType === 'CHECKING'
                      ? 'border-secondary-500 bg-secondary-500'
                      : 'border-secondary-500 bg-transparent'
                  )}
                >
                  <Text
                    className={cx(
                      'text-center text-base font-medium',
                      accountType === 'CHECKING' ? 'text-neutral-900' : 'text-white'
                    )}
                    numberOfLines={1}
                  >
                    {tWithdrawal('checking')}
                  </Text>
                </Pressable>

                {/* Savings */}
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setAccountType('SAVINGS')}
                  className={cx(
                    'h-12 flex-1 items-center justify-center rounded-full border',
                    accountType === 'SAVINGS'
                      ? 'border-secondary-500 bg-secondary-500'
                      : 'border-secondary-500 bg-transparent'
                  )}
                >
                  <Text
                    className={cx(
                      'text-center text-base font-medium',
                      accountType === 'SAVINGS' ? 'text-neutral-900' : 'text-white'
                    )}
                    numberOfLines={1}
                  >
                    {tWithdrawal('savings')}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Account Number Input */}
            <View>
              <Text className="mb-2 text-base font-medium text-primary-50">{getAccountNumberLabel()}</Text>
              <TextInput
                className="rounded-full bg-secondary-gray px-4 py-3 text-base text-primary-50"
                placeholder={tWithdrawal('accountNumberPlaceholder')}
                placeholderTextColor={ComponentColors.primary[50] + '80'}
                value={accountNumber}
                onChangeText={handleAccountNumberChange}
                keyboardType="numeric"
                maxLength={22}
              />
              {accountNumberError && (
                <Text className="mt-1 px-4 text-sm text-red-500">{accountNumberError}</Text>
              )}
            </View>

            {/* Account Alias Input (hidden for Colombia) */}
            {countryCode !== 'CO' && (
              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">
                  {tWithdrawal('accountAlias')}
                </Text>
                <TextInput
                  className="rounded-full bg-secondary-gray px-4 py-3 text-base text-primary-50"
                  placeholder={tWithdrawal('accountAliasPlaceholder')}
                  placeholderTextColor={ComponentColors.primary[50] + '80'}
                  value={accountAlias}
                  onChangeText={handleAccountAliasChange}
                  maxLength={22}
                />
                {accountAliasError && (
                  <Text className="mt-1 px-4 text-sm text-red-500">{accountAliasError}</Text>
                )}
              </View>
            )}

            {/* Routing Number Input (only for US) */}
            {countryCode === 'US' && (
              <View>
                <Text className="mb-2 text-base font-medium text-primary-50">
                  {tWithdrawal('routingNumber')}
                </Text>
                <TextInput
                  className="rounded-full bg-secondary-gray px-4 py-3 text-base text-primary-50"
                  placeholder={tWithdrawal('routingNumberPlaceholder')}
                  placeholderTextColor={ComponentColors.primary[50] + '80'}
                  value={routingNumber}
                  onChangeText={handleRoutingNumberChange}
                  keyboardType="numeric"
                  maxLength={9}
                />
                {routingNumberError && (
                  <Text className="mt-1 px-4 text-sm text-red-500">{routingNumberError}</Text>
                )}
              </View>
            )}
          </SafeAreaScrollView>

          {/* Action Buttons */}
          <View className="gap-y-3 px-7 pb-5">
            <Button
              className="py-5"
              title={tWithdrawal('addButton')}
              onPress={handleAddBankAccount}
              disabled={!canAddBankAccount() || addBankMutation.isPending}
              loading={addBankMutation.isPending}
            />
            <Pressable accessibilityRole="button" onPress={() => router.back()} className="py-3">
              <Text className="text-center text-base font-semibold text-primary-50">
                {tWithdrawal('cancel')}
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
