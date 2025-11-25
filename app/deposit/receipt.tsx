import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useUploadPaymentReceipt } from '@/lib/api/deposit';
import { BankParams } from '@/lib/types/deposit';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import * as DocumentPicker from 'expo-document-picker';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Image, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DepositReceiptScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { bankDetails, sourceCurrency, targetCurrency } = useLocalSearchParams();

  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const uploadReceipt = useUploadPaymentReceipt();

  const bankParams: BankParams = useMemo(() => {
    if (typeof bankDetails === 'string') {
      return JSON.parse(bankDetails) as BankParams;
    }
    return bankDetails as BankParams;
  }, [bankDetails]);

  const country = useMemo(() => {
    const currency = sourceCurrency as string;
    switch (currency) {
      case 'ARS':
        return 'AR';
      case 'MXN':
        return 'MX';
      case 'PEN':
        return 'PE';
      default:
        return 'AR';
    }
  }, [sourceCurrency]);

  const formatCurrency = (value: number, currency: string) => {
    if (currency === 'ARS' || currency === 'CLP') {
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

  const handlePickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedFile(result.assets[0]);
      }
    } catch (error) {
      console.error('Error picking document:', error);
      Alert.alert(tCommon('error'), 'Failed to pick document');
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
  };

  const handleCopyToClipboard = async (text: string, fieldName: string) => {
    await Clipboard.setStringAsync(text);
    Alert.alert(tCommon('success'), `${fieldName} ${tCommon('copiedToClipboard')}`);
  };

  const handleCopyAllBankDetails = async () => {
    const details = getBankDetailsText();
    await Clipboard.setStringAsync(details);
    Alert.alert(tCommon('success'), tCommon('copiedToClipboard'));
  };

  const getBankDetailsText = () => {
    const lines: string[] = [];

    if (country === 'MX' && bankParams.bank.account_number) {
      lines.push(`${tDeposit('checkingNumber')}: ${bankParams.bank.account_number}`);
    }

    if (country === 'AR') {
      if (bankParams.bank.account_number) {
        lines.push(`CBU: ${bankParams.bank.account_number}`);
      }
      if (bankParams.bank.memo) {
        lines.push(`${tDeposit('alias')}: ${bankParams.bank.memo}`);
      }
      if (bankParams.bank.details.name) {
        lines.push(`${tDeposit('bank')}: ${bankParams.bank.details.name}`);
      }
      if (bankParams.bank.details.beneficiary_name) {
        lines.push(`${tDeposit('beneficiaryName')}: ${bankParams.bank.details.beneficiary_name}`);
      }
    }

    if (country === 'PE') {
      if (bankParams.bank.details.id) {
        lines.push(`RUC: ${bankParams.bank.details.id}`);
      }
      if (bankParams.bank.account_number) {
        lines.push(`CTA: ${bankParams.bank.account_number}`);
      }
      if (bankParams.bank.routing_number) {
        lines.push(`CCI: ${bankParams.bank.routing_number}`);
      }
      if (bankParams.bank.details.name) {
        lines.push(`${tDeposit('bank')}: ${bankParams.bank.details.name}`);
      }
      if (bankParams.bank.details.beneficiary_name) {
        lines.push(`${tDeposit('beneficiaryName')}: ${bankParams.bank.details.beneficiary_name}`);
      }
    }

    lines.push(
      `${tDeposit('amount')}: $${formatCurrency(bankParams.info.conversion.amount, sourceCurrency as string)} ${sourceCurrency}`
    );

    return lines.join('\n');
  };

  const handleFinish = async () => {
    if (!selectedFile) {
      Alert.alert(tCommon('error'), tDeposit('pleaseAttachReceipt'));
      return;
    }
    if (!bankParams.info.order_id) {
      Alert.alert(tCommon('error'), 'Order ID not found');
      return;
    }

    try {
      // Create file object for upload
      const file = {
        uri: selectedFile.uri,
        name: selectedFile.name,
        type: selectedFile.mimeType || 'application/octet-stream'
      } as any;

      await uploadReceipt.mutateAsync({
        orderId: bankParams.info.order_id,
        file
      });

      // Navigate to success screen
      router.replace({
        pathname: Screens.PURCHASE_CONFIRMATIONS,
        params: {
          confirmationTitleText: tDeposit('depositConfirmationTitle', {
            amount: bankParams.info.conversion.amount.toString(),
            currency: sourceCurrency as string
          }),
          confirmationDescriptionText: tDeposit('depositConfirmationDescription'),
          status: PurchaseStatus.SUCCESS
        }
      });
    } catch (error: any) {
      console.error('Error uploading receipt:', error);
      Alert.alert(tCommon('error'), error.message || tDeposit('uploadReceiptError'));
    }
  };

  const renderBankDetail = (label: string, value: string, showCopy: boolean = false) => {
    if (!value) return null;

    return (
      <View className="mb-3">
        <Text className="mb-1 text-sm text-primary-50/70">{label}</Text>
        <View className="flex-row items-center justify-between">
          <Text className="text-base font-semibold text-white">{value}</Text>
          {showCopy && (
            <TouchableOpacity onPress={() => handleCopyToClipboard(value, label)}>
              <Ionicons name="copy-outline" size={20} color={ComponentColors.primary[50]} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1">
          <PrimaryAppBar title={tDeposit('addMoney')} />
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
            <View className="flex flex-col gap-y-6">
              {/* Title */}
              <View className="mt-8">
                <Text className="text-center text-xl font-semibold text-white">
                  {tDeposit('bankTransferTitle')}
                </Text>
              </View>

              {/* Bank Money Image - you can add this asset */}
              <View className="items-center py-4">
                <View className="h-48 w-48 items-center justify-center rounded-full bg-primary-500/10">
                  <Ionicons name="card-outline" size={80} color={ComponentColors.primary[500]} />
                </View>
              </View>

              {/* Transfer Steps */}
              <View className="gap-y-3">
                <View className="flex-row items-start">
                  <View className="mr-3 h-6 w-6 items-center justify-center rounded-full bg-primary-500">
                    <Text className="text-sm font-semibold text-white">1</Text>
                  </View>
                  <Text className="flex-1 text-base text-white">{tDeposit('openBankingApp')}</Text>
                </View>
                <View className="flex-row items-start">
                  <View className="mr-3 h-6 w-6 items-center justify-center rounded-full bg-primary-500">
                    <Text className="text-sm font-semibold text-white">2</Text>
                  </View>
                  <Text className="flex-1 text-base text-white">
                    {tDeposit('transferExactAmount')}{' '}
                    <Text className="font-bold">
                      ${formatCurrency(bankParams.info.conversion.amount, sourceCurrency as string)}{' '}
                      {sourceCurrency}
                    </Text>
                  </Text>
                </View>
              </View>

              {/* Disclaimer */}
              <View className="rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-4">
                <Text className="text-sm text-yellow-200">
                  <Text className="font-bold">{tDeposit('important')}: </Text>
                  {tDeposit('depositDisclaimer')}
                </Text>
              </View>

              {/* Bank Details Card */}
              <View className="rounded-3xl border border-white/20 bg-black/40 p-5">
                <View className="mb-4 flex-row items-center justify-between">
                  <Text className="text-lg font-semibold text-white">{tDeposit('bankData')}</Text>
                  <TouchableOpacity className="flex-row items-center" onPress={handleCopyAllBankDetails}>
                    <Text className="mr-2 text-sm text-primary-500">{tDeposit('copy')}</Text>
                    <Ionicons name="copy-outline" size={20} color={ComponentColors.primary[500]} />
                  </TouchableOpacity>
                </View>

                <View className="space-y-3">
                  {country === 'MX' &&
                    renderBankDetail(tDeposit('checkingNumber'), bankParams.bank.account_number || '', true)}
                  {bankParams.bank.details.name &&
                    renderBankDetail(tDeposit('bank'), bankParams.bank.details.name)}
                  {bankParams.bank.details.beneficiary_name &&
                    renderBankDetail(tDeposit('beneficiaryName'), bankParams.bank.details.beneficiary_name)}

                  {country === 'AR' && (
                    <>
                      {renderBankDetail('CBU', bankParams.bank.account_number || '', true)}
                      {bankParams.bank.memo &&
                        renderBankDetail(tDeposit('alias'), bankParams.bank.memo, true)}
                      {bankParams.bank.details.name &&
                        renderBankDetail(tDeposit('bank'), bankParams.bank.details.name)}
                      {bankParams.bank.details.beneficiary_name &&
                        renderBankDetail(
                          tDeposit('beneficiaryName'),
                          bankParams.bank.details.beneficiary_name
                        )}
                    </>
                  )}

                  {country === 'PE' && (
                    <>
                      {renderBankDetail('RUC', bankParams.bank.details.id || '', true)}
                      {renderBankDetail('CTA', bankParams.bank.account_number || '', true)}
                      {renderBankDetail('CCI', bankParams.bank.routing_number || '', true)}
                      {bankParams.bank.details.name &&
                        renderBankDetail(tDeposit('bank'), bankParams.bank.details.name)}
                      {bankParams.bank.details.beneficiary_name &&
                        renderBankDetail(
                          tDeposit('beneficiaryName'),
                          bankParams.bank.details.beneficiary_name
                        )}
                    </>
                  )}

                  <View className="h-px w-full bg-separator" />

                  {renderBankDetail(
                    tDeposit('amount'),
                    `$${formatCurrency(bankParams.info.conversion.amount, sourceCurrency as string)} ${sourceCurrency}`
                  )}
                </View>
              </View>

              {/* Receipt Upload Section */}
              {selectedFile && (
                <View className="rounded-2xl border border-white/20 bg-gray-200 p-4">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-1 flex-row items-center">
                      <View className="mr-3 h-10 w-10 items-center justify-center rounded-full bg-primary-500">
                        <Ionicons name="document-text" size={20} color="white" />
                      </View>
                      <Text className="flex-1 font-medium text-gray-900" numberOfLines={1}>
                        {selectedFile.name}
                      </Text>
                    </View>
                    <TouchableOpacity onPress={handleRemoveFile} className="ml-2">
                      <Ionicons name="trash-outline" size={24} color="#999" />
                    </TouchableOpacity>
                  </View>
                </View>
              )}

              {/* Destination Disclaimer */}
              <View className="mb-20 rounded-2xl border border-white/20 bg-black/20 p-4">
                <Text className="text-sm text-primary-50/70">{tDeposit('depositDestinationDisclaimer')}</Text>
              </View>
            </View>
          </SafeAreaScrollView>

          {/* Bottom Button */}
          <View className="px-7 pb-5">
            {selectedFile ? (
              <Button
                className="py-5"
                title={uploadReceipt.isPending ? tCommon('processing') : tDeposit('finish')}
                onPress={handleFinish}
                intent="primary"
                disabled={uploadReceipt.isPending}
              />
            ) : (
              <Button
                className="py-5"
                title={tDeposit('attachReceipt')}
                onPress={handlePickDocument}
                intent="primary"
              />
            )}
            {uploadReceipt.isPending && (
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
