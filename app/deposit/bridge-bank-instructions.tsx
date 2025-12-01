import background from '@/assets/images/background-2.png';
import FourIcon from '@/assets/images/four.png';
import OneIcon from '@/assets/images/one.png';
import ThreeIcon from '@/assets/images/three.png';
import TwoIcon from '@/assets/images/two.png';
import WarningIcon from '@/assets/svg/warning.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_5 } from '@/constants/dimensions';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { BankParams } from '@/lib/types/deposit';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BridgeBankInstructionsScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { bankDetails, originalAmount, fee: feeParam } = useLocalSearchParams();

  const [hasTransferred, setHasTransferred] = useState(false);
  const [isExactTransferAmountChecked, setIsExactTransferAmountChecked] = useState(false);
  const [isUnderstandingMessageChecked, setIsUnderstandingMessageChecked] = useState(false);

  const bankParams: BankParams = useMemo(() => {
    if (typeof bankDetails === 'string') {
      return JSON.parse(bankDetails) as BankParams;
    }
    return bankDetails as BankParams;
  }, [bankDetails]);

  const formatCurrency = (value: number, currency: string) => {
    return value.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  const handleCopyToClipboard = async (text: string, fieldName: string) => {
    await Clipboard.setStringAsync(text);
  };

  const handleCopyAllBankDetails = async () => {
    const details = getBankDetailsText();
    await Clipboard.setStringAsync(details);
  };

  const getBankDetailsText = () => {
    const lines: string[] = [];
    const bank = bankParams.bank;
    const memoCode = bankParams.info.memo;

    if (bank.account_number) {
      lines.push(`${tDeposit('accountNumber')}: ${bank.account_number}`);
    }
    if (bank.details.address) {
      lines.push(`${tDeposit('address')}: ${bank.details.address}`);
    }
    if (bank.details.name) {
      lines.push(`${tDeposit('bankName')}: ${bank.details.name}`);
    }
    if (bank.details.beneficiary_name) {
      lines.push(`${tDeposit('beneficiary')}: ${bank.details.beneficiary_name}`);
    }
    lines.push(`${tDeposit('currency')}: USD`);
    if (bank.routing_number) {
      lines.push(`${tDeposit('routingNumber')}: ${bank.routing_number}`);
    }
    if (memoCode) {
      lines.push(`${tDeposit('memoCode')}: ${memoCode}`);
    }
    lines.push(`${tDeposit('paymentRail')}: ACH`);

    return lines.join('\n');
  };

  const renderBankDetail = (label: string, value: string) => {
    if (!value) return null;

    return (
      <View className="mb-3 flex-row items-start justify-between">
        <View className="flex-1">
          <Text className="mb-1 text-sm text-primary-50/70">{label}</Text>
          <Text className="text-base font-semibold text-white">{value}</Text>
        </View>
        <TouchableOpacity onPress={() => handleCopyToClipboard(value, label)} className="ml-2 p-2">
          <Ionicons name="copy-outline" size={20} color={ComponentColors.primary[50]} />
        </TouchableOpacity>
      </View>
    );
  };

  const renderCheckbox = ({
    value,
    labelText,
    amount,
    onPress
  }: {
    value: boolean;
    labelText: string;
    amount?: string;
    onPress: () => void;
  }) => {
    return (
      <TouchableOpacity onPress={onPress} className="mb-4 flex-row items-center" activeOpacity={0.7}>
        <View
          className={`mr-3 h-6 w-6 items-center justify-center rounded border-2 ${
            value ? 'border-primary-500 bg-primary-500' : 'border-primary-50/50 bg-transparent'
          }`}
        >
          {value && <Ionicons name="checkmark" size={16} color="white" />}
        </View>
        <View className="flex-1">
          <Text className="text-base text-primary-50">
            {labelText}
            {amount && <Text className="font-bold"> ${amount}</Text>}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  const handleConfirm = () => {
    router.replace({
      pathname: Screens.PURCHASE_CONFIRMATIONS,
      params: {
        confirmationTitleText: tDeposit('processingPaymentTitle'),
        confirmationDescriptionText: tDeposit('processingPaymentDescription'),
        status: PurchaseStatus.SUCCESS
      }
    });
  };

  const amountToReceive = originalAmount
    ? Number(originalAmount)
    : Number(bankParams.info.conversion.usdAmount || bankParams.info.conversion.amount || 0);
  const fee = feeParam ? Number(feeParam) : Number(bankParams.info.fee || 0);
  const transferAmount = amountToReceive + fee;
  const memoCode = bankParams.info.memo || bankParams.bank.memo;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('addMoney')} />
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
            <View className="flex flex-col gap-y-6">
              <View className="mt-4 rounded-3xl border border-white/20 bg-black/40 p-5">
                <Text className="mb-4 text-lg font-semibold text-white">
                  {tDeposit('howToDepositToInnverso')}
                </Text>

                <View className="mb-4 flex-col gap-y-4">
                  <View className="flex-row items-center gap-x-2">
                    <WarningIcon width={dSizeX1_5} height={dSizeX1_5} color={ComponentColors.yellow[400]} />
                    <Text className="flex-1 text-sm text-primary-50/90">
                      {tDeposit('bridgeDepositDisclaimerOne')}
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-x-2">
                    <WarningIcon width={dSizeX1_5} height={dSizeX1_5} color={ComponentColors.yellow[400]} />
                    <Text className="flex-1 text-sm text-primary-50/90">
                      {tDeposit('bridgeDepositDisclaimerTwo')}
                    </Text>
                  </View>
                </View>

                <View className="mb-4 flex-col gap-y-4">
                  <View className="flex-row items-center gap-x-2">
                    <Image source={OneIcon} style={{ width: dSizeX1_5, height: dSizeX1_5 }} />
                    <Text className="flex-1 text-sm text-primary-50">{tDeposit('bridgeDepositStepOne')}</Text>
                  </View>
                  <View className="flex-row items-center gap-x-2">
                    <Image source={TwoIcon} style={{ width: dSizeX1_5, height: dSizeX1_5 }} />
                    <View className="flex-1">
                      <Text className="text-sm text-primary-50">{tDeposit('bridgeDepositStepTwo')}</Text>
                      <View className="mt-1 flex-row items-center">
                        <Text className="text-lg font-bold text-primary-500">
                          ${formatCurrency(transferAmount, 'USD')}
                        </Text>
                        <TouchableOpacity
                          onPress={() => handleCopyToClipboard(transferAmount.toFixed(2), 'Amount')}
                          className="ml-2 p-1"
                        >
                          <Ionicons name="copy-outline" size={16} color={ComponentColors.primary[50]} />
                        </TouchableOpacity>
                      </View>
                    </View>
                  </View>
                  <View className="flex-row items-center gap-x-2">
                    <Image source={ThreeIcon} style={{ width: dSizeX1_5, height: dSizeX1_5 }} />
                    <Text className="flex-1 text-sm text-primary-50">
                      {tDeposit('bridgeDepositStepThree')}
                    </Text>
                  </View>

                  <View className="mt-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                    <View className="mb-3 flex-row items-center justify-between">
                      <Text className="text-base font-semibold text-white">
                        {tDeposit('bankAccountDetails')}
                      </Text>
                    </View>

                    <View className="space-y-2">
                      {renderBankDetail(tDeposit('bankName'), bankParams.bank.details.name || '')}
                      {renderBankDetail(tDeposit('address'), bankParams.bank.details.address || '')}
                      {renderBankDetail(
                        tDeposit('bankBeneficiaryName'),
                        bankParams.bank.details.beneficiary_name || ''
                      )}
                      {renderBankDetail(tDeposit('bankAccountCurrency'), 'USD')}
                      {renderBankDetail(tDeposit('bankRoutingNumber'), bankParams.bank.routing_number || '')}
                      {renderBankDetail(tDeposit('bankAccountNumber'), bankParams.bank.account_number || '')}
                      {renderBankDetail(tDeposit('bankSendMethod'), 'ACH')}
                      {renderBankDetail(tDeposit('memoCode'), memoCode || '')}
                    </View>

                    {memoCode && (
                      <View className="mt-3 rounded-lg bg-primary-500/10 p-2">
                        <Text className="text-xs text-primary-50/80">{tDeposit('memoDisclaimer')}</Text>
                      </View>
                    )}
                    <View className="mt-4">
                      <Button
                        title={tDeposit('copyAllBankDetails')}
                        onPress={handleCopyAllBankDetails}
                        intent="secondary"
                        size="sm"
                        width="full"
                        Icon={() => (
                          <Ionicons name="copy-outline" size={18} color={ComponentColors.primary[50]} />
                        )}
                      />
                    </View>
                  </View>
                  <View className="flex-row items-center gap-x-2">
                    <Image source={FourIcon} style={{ width: dSizeX1_5, height: dSizeX1_5 }} />
                    <Text className="flex-1 text-sm text-primary-50">
                      {tDeposit('bridgeDepositStepFour')}
                    </Text>
                  </View>
                </View>
              </View>

              <View className="rounded-3xl border border-white/20 bg-black/40 p-5">
                {renderCheckbox({
                  value: hasTransferred,
                  labelText: tDeposit('bridgeCheckOne'),
                  onPress: () => setHasTransferred(!hasTransferred)
                })}

                {renderCheckbox({
                  value: isExactTransferAmountChecked,
                  labelText: tDeposit('bridgeCheckTwo'),
                  amount: tDeposit('bridgeCheckTwoAmount', { amount: formatCurrency(transferAmount, 'USD') }),
                  onPress: () => setIsExactTransferAmountChecked(!isExactTransferAmountChecked)
                })}

                {renderCheckbox({
                  value: isUnderstandingMessageChecked,
                  labelText: tDeposit('bridgeCheckThree'),
                  onPress: () => setIsUnderstandingMessageChecked(!isUnderstandingMessageChecked)
                })}
              </View>
            </View>
          </SafeAreaScrollView>

          <View className="px-7 pb-5">
            <Button
              className="py-5"
              title={tDeposit('bridgeConfirmButton')}
              onPress={handleConfirm}
              intent="primary"
              disabled={!hasTransferred || !isExactTransferAmountChecked || !isUnderstandingMessageChecked}
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
