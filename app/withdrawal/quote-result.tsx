import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useSetWithdrawal } from '@/lib/api/withdrawal';
import { balanceActions } from '@/lib/store';
import { BankAccountType, WithdrawalQuoteInfo } from '@/lib/types/withdrawal';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WithdrawalQuoteResultScreen() {
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);
  const params = useLocalSearchParams();
  
  const amount_usd = parseFloat(params.amount_usd as string);
  const amount_local = parseFloat(params.amount_local as string);
  const fee = parseFloat(params.fee as string);
  const rate = parseFloat(params.rate as string);
  const selectedCurrency = params.selectedCurrency as string;
  const targetCurrency = params.targetCurrency as string;
  const bankId = parseInt(params.bankId as string);
  const bankName = params.bankName as string;
  const bankAccountType = params.bankAccountType as BankAccountType;
  const quoteInfo = JSON.parse(params.quoteInfo as string) as WithdrawalQuoteInfo;

  const setWithdrawalMutation = useSetWithdrawal();

  const formatCurrency = (value: number, currency: string) => {
    if (currency === 'CLP' || currency === 'COP' || currency === 'ARS') {
      return value.toLocaleString('es-CL', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
      });
    }
    if (currency === 'PEN') {
      return value.toLocaleString('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      });
    }
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleConfirm = async () => {
    try {
      await setWithdrawalMutation.mutateAsync({
        amount: amount_usd,
        funds_transfer_type: 'wire',
        bank_account_id: bankId,
        bank_account_type: bankAccountType,
        rate: rate,
        quoteInfo: quoteInfo
      });

      // Update balance
      balanceActions.subtractFromCurrentBalance(amount_usd);

      const formattedAmount = formatCurrency(
        selectedCurrency === 'USD' ? amount_usd : amount_local,
        selectedCurrency
      );

      router.push({
        pathname: Screens.PURCHASE_CONFIRMATIONS,
        params: {
          confirmationTitleText: tWithdrawal('withdrawalConfirmationTitle') || 'Withdrawal Successful',
          confirmationDescriptionText: tWithdrawal('withdrawalConfirmationDescription', {
            amount: formattedAmount,
            currency: selectedCurrency
          }) || `Successfully withdrew ${formattedAmount} ${selectedCurrency}`,
          status: PurchaseStatus.SUCCESS
        }
      });
    } catch (error) {
      Alert.alert(
        tWithdrawal('error') || 'Error',
        tWithdrawal('withdrawalFailed') || 'Failed to process withdrawal. Please try again.'
      );
    }
  };

  const displayAmount = selectedCurrency === 'USD' ? amount_usd : amount_local;
  const displayReceiveAmount = selectedCurrency === 'USD' ? amount_local : amount_usd;
  const displayReceiveCurrency = selectedCurrency === 'USD' ? targetCurrency : 'USD';

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tWithdrawal('quoteTitle')} />
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
            <View className="space-y-6">
              {/* Bank Info Card */}
              <View className="rounded-3xl border border-white/20 bg-black/40 p-5">
                <Text className="mb-2 text-sm font-normal text-primary-50/70">
                  {tWithdrawal('bankAccount') || 'Bank Account'}
                </Text>
                <Text className="text-base font-semibold text-white">{bankName}</Text>
              </View>

              {/* Quote Result Card */}
              <View className="rounded-3xl border border-white/20 bg-black/40 p-5">
                <Text className="mb-4 text-xl font-medium text-white">
                  {tWithdrawal('quoteResult') || 'Withdrawal Details'}
                </Text>

                <View className="space-y-3">
                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">
                      {tWithdrawal('youWithdraw') || 'You Withdraw'}
                    </Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(displayAmount, selectedCurrency)} {selectedCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">
                      {tWithdrawal('transactionFee') || 'Transaction Fee'}
                    </Text>
                    <Text className="text-base font-semibold text-white">
                      {formatCurrency(fee, 'USD')} USD
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">
                      {tWithdrawal('exchangeRate') || 'Exchange Rate'}
                    </Text>
                    <Text className="text-base font-semibold text-white">
                      1 USD = {formatCurrency(rate, targetCurrency)} {targetCurrency}
                    </Text>
                  </View>

                  <View className="h-px w-full bg-separator" />

                  <View className="flex-row items-center justify-between">
                    <Text className="text-sm font-normal text-primary-50/70">
                      {tWithdrawal('youReceive') || 'You Receive'}
                    </Text>
                    <Text className="text-lg font-bold text-white">
                      {formatCurrency(displayReceiveAmount, displayReceiveCurrency)} {displayReceiveCurrency}
                    </Text>
                  </View>

                  <View className="mt-3 rounded-xl bg-primary-50/10 p-3">
                    <Text className="text-xs font-normal text-primary-50/70">
                      {tWithdrawal('quoteExpiry') || 'This quote is valid for 5 minutes'}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </SafeAreaScrollView>
          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={tWithdrawal('withdrawMoney') || 'Confirm Withdrawal'}
              onPress={handleConfirm}
              intent="primary"
              disabled={setWithdrawalMutation.isPending}
              loading={setWithdrawalMutation.isPending}
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

