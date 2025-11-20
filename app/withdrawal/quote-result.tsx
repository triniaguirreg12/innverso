import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useMakeWithdrawal, useSetWithdrawal, useStartKadoWithdrawal } from '@/lib/api/withdrawal';
import {
  validateWithdrawBridge,
  validateWithdrawKado,
  validateWithdrawKoywe,
  validateWithdrawMovemoney
} from '@/lib/services/withdrawal';
import { authActions, balanceActions } from '@/lib/store';
import {
  BankAccountType,
  MakeWithdrawalRequest,
  SetWithdrawalRequest,
  WithdrawalQuoteInfo,
  WithdrawalTransferMethod
} from '@/lib/types/withdrawal';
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
  const sourceCurrency = params.sourceCurrency as string;
  const selectedCurrency = params.selectedCurrency as string;
  const targetCurrency = params.targetCurrency as string;
  const bankId = parseInt(params.bankId as string);
  const bankName = params.bankName as string;
  const bankAccountType = params.bankAccountType as BankAccountType;
  const quoteInfo = JSON.parse(params.quoteInfo as string) as WithdrawalQuoteInfo;
  const transferMethod = (params.transferMethod as WithdrawalTransferMethod) || 'bank-transfer';
  const unsignedTransaction = params.unsignedTransaction as string | undefined;

  const countryCode = authActions.getCountryCode() || 'CL';
  const setWithdrawalMutation = useSetWithdrawal();
  const makeWithdrawalMutation = useMakeWithdrawal();
  const startKadoWithdrawalMutation = useStartKadoWithdrawal();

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
    // Check validation results
    const isKado = validateWithdrawKado(countryCode, transferMethod);
    const isBridge = validateWithdrawBridge(countryCode, transferMethod);
    const isMovemoney = validateWithdrawMovemoney(countryCode, transferMethod);
    const isKoywe = validateWithdrawKoywe(countryCode, transferMethod);

    try {
      // Determine which withdrawal flow to use based on country and transfer method
      if (isKado) {
        // Kado flow: US + bank-transfer
        const kadoRequest = {
          amount: amount_usd,
          currency: selectedCurrency,
          type: 'bank-transfer'
        };

        const kadoResponse = await startKadoWithdrawalMutation.mutateAsync(kadoRequest);

        if (kadoResponse.url) {
          router.push({
            pathname: Screens.WITHDRAWAL_KADO_WEBVIEW,
            params: {
              kadoUrl: kadoResponse.url,
              amount: amount_usd.toString(),
              currency: selectedCurrency
            }
          });
        } else {
          throw new Error('Kado URL not received');
        }
      } else if (isBridge) {
        // Bridge flow: US + bridge
        router.push({
          pathname: Screens.WITHDRAWAL_BRIDGE_SUMMARY,
          params: {
            amount_usd: amount_usd.toString(),
            amount_local: amount_local.toString(),
            fee: fee.toString(),
            rate: rate.toString(),
            sourceCurrency,
            selectedCurrency,
            targetCurrency,
            bankId: bankId.toString(),
            bankName,
            bankAccountType,
            quoteInfo: JSON.stringify(quoteInfo)
          }
        });
      } else if (isMovemoney) {
        // Movemoney (MX) flow: Uses /withdrawal/make endpoint
        if (!unsignedTransaction) {
          throw new Error('Unsigned transaction is required for Movemoney withdrawals');
        }

        const withdrawalRequest: MakeWithdrawalRequest = {
          amount: amount_usd,
          funds_transfer_type: 'wire' as const,
          bank_account_id: bankId,
          bank_account_type: bankAccountType,
          account_type: bankAccountType,
          rate: rate,
          quoteInfo: quoteInfo,
          unsignedTransaction: unsignedTransaction,
          sourceCurrency: sourceCurrency,
          targetCurrency: targetCurrency
        };

        await makeWithdrawalMutation.mutateAsync(withdrawalRequest);
        balanceActions.subtractFromCurrentBalance(amount_usd);

        const formattedAmount = formatCurrency(
          selectedCurrency === 'USD' ? amount_usd : amount_local,
          selectedCurrency
        );

        router.push({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tWithdrawal('withdrawalConfirmationTitle') || 'Withdrawal Successful',
            confirmationDescriptionText:
              tWithdrawal('withdrawalConfirmationDescription', {
                amount: formattedAmount,
                currency: selectedCurrency
              }) || `Successfully withdrew ${formattedAmount} ${selectedCurrency}`,
            status: PurchaseStatus.SUCCESS
          }
        });
      } else if (isKoywe) {
        // Koywe (CL/CO/PE/AR) flow: Standard withdrawal using /withdrawal/set
        const withdrawalRequest: SetWithdrawalRequest = {
          amount: amount_usd,
          funds_transfer_type: 'wire' as const,
          bank_account_id: bankId,
          bank_account_type: bankAccountType,
          account_type: bankAccountType,
          rate: rate,
          quoteInfo: quoteInfo,
          ...(unsignedTransaction && { unsignedTransaction })
        };

        await setWithdrawalMutation.mutateAsync(withdrawalRequest);
        balanceActions.subtractFromCurrentBalance(amount_usd);

        const formattedAmount = formatCurrency(
          selectedCurrency === 'USD' ? amount_usd : amount_local,
          selectedCurrency
        );

        router.push({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tWithdrawal('withdrawalConfirmationTitle') || 'Withdrawal Successful',
            confirmationDescriptionText:
              tWithdrawal('withdrawalConfirmationDescription', {
                amount: formattedAmount,
                currency: selectedCurrency
              }) || `Successfully withdrew ${formattedAmount} ${selectedCurrency}`,
            status: PurchaseStatus.SUCCESS
          }
        });
      } else {
        // Default flow: Standard withdrawal
        const withdrawalRequest: SetWithdrawalRequest = {
          amount: amount_usd,
          funds_transfer_type: 'wire' as const,
          bank_account_id: bankId,
          bank_account_type: bankAccountType,
          account_type: bankAccountType,
          rate: rate,
          quoteInfo: quoteInfo,
          ...(unsignedTransaction && { unsignedTransaction })
        };

        await setWithdrawalMutation.mutateAsync(withdrawalRequest);
        balanceActions.subtractFromCurrentBalance(amount_usd);

        const formattedAmount = formatCurrency(
          selectedCurrency === 'USD' ? amount_usd : amount_local,
          selectedCurrency
        );

        router.push({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tWithdrawal('withdrawalConfirmationTitle') || 'Withdrawal Successful',
            confirmationDescriptionText:
              tWithdrawal('withdrawalConfirmationDescription', {
                amount: formattedAmount,
                currency: selectedCurrency
              }) || `Successfully withdrew ${formattedAmount} ${selectedCurrency}`,
            status: PurchaseStatus.SUCCESS
          }
        });
      }
    } catch (error) {
      console.error('[handleConfirm] Error:', error);
      Alert.alert(
        tWithdrawal('errorTitle') || 'Error',
        error instanceof Error ? error.message : tWithdrawal('errorMessage') || 'An error occurred'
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
            <View className="flex flex-col gap-y-6">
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
              disabled={
                setWithdrawalMutation.isPending ||
                makeWithdrawalMutation.isPending ||
                startKadoWithdrawalMutation.isPending
              }
              loading={
                setWithdrawalMutation.isPending ||
                makeWithdrawalMutation.isPending ||
                startKadoWithdrawalMutation.isPending
              }
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
