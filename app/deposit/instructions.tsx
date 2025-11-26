import background from '@/assets/images/background-2.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX2_5 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCreateCashDeposit } from '@/lib/api/deposit/useCashDeposit';
import type { Retailer } from '@/lib/types/deposit';
import { Image } from 'expo-image';
import * as Linking from 'expo-linking';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ActivityIndicator, Alert, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AddressData {
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  fullAddress: string;
  placeId?: string;
}

export default function DepositInstructionsScreen() {
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { retailer, address } = useLocalSearchParams<{ retailer?: string; address?: string }>();
  const [isCreatingDeposit, setIsCreatingDeposit] = useState(false);

  const createCashDeposit = useCreateCashDeposit();

  const retailerData: Retailer | null = useMemo(() => {
    if (!retailer) return null;
    try {
      return JSON.parse(retailer) as Retailer;
    } catch {
      return null;
    }
  }, [retailer]);

  const addressData: AddressData | null = useMemo(() => {
    if (!address) return null;
    try {
      return JSON.parse(address) as AddressData;
    } catch {
      return null;
    }
  }, [address]);

  const handleGetDirections = useCallback(async () => {
    if (!addressData || !addressData.fullAddress) {
      Alert.alert(tCommon('error'), tDeposit('addressNotAvailable'));
      return;
    }

    const address = encodeURIComponent(addressData.fullAddress);
    const url = `https://maps.google.com/?daddr=${address}`; //verificar esto

    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert(tCommon('error'), tDeposit('cannotOpenMapsApplication'));
      }
    } catch (error) {
      console.error('Error opening maps:', error);
      Alert.alert(tCommon('error'), tDeposit('errorOpeningMaps'));
    }
  }, [addressData]);

  const handleSeeTutorial = useCallback(() => {
    router.back();
  }, [router]);

  const handleCreateBarcode = useCallback(async () => {
    if (!retailerData || !retailerData.retailerId) {
      Alert.alert(tCommon('error'), tDeposit('missingRetailerInformation'));
      return;
    }

    setIsCreatingDeposit(true);

    try {
      const response = await createCashDeposit.mutateAsync({
        retailerId: retailerData.retailerId
      });

      router.push({
        pathname: Screens.DEPOSIT_BARCODE,
        params: {
          depositData: JSON.stringify(response)
        }
      });
    } catch (error: any) {
      console.error('Error creating cash deposit:', error);
      Alert.alert(tCommon('error'), error.message);
    } finally {
      setIsCreatingDeposit(false);
    }
  }, [retailerData, createCashDeposit, router]);

  const renderStep = (stepNumber: number, text: string) => {
    return (
      <View key={stepNumber} className="mb-4 flex-row items-start">
        <View className="mr-3 h-6 w-6 items-center justify-center rounded-full bg-secondary-500">
          <Text className="text-sm font-semibold text-primary-900">{stepNumber}</Text>
        </View>
        <Text className="flex-1 text-base text-primary-50">{text}</Text>
      </View>
    );
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tDeposit('depositTitle')} buildDefaultLeading={false} />
        <View className="flex-1">
          <SafeAreaScrollView className="flex-1 px-5 pt-4">
            {/* Retailer Info */}
            {retailerData && (
              <View className="mb-6 flex-row items-center">
                {retailerData.icon && (
                  <Image
                    source={retailerData.icon}
                    style={{ width: dSizeX2_5, height: dSizeX2_5 }}
                    contentFit="contain"
                    className="mr-8 rounded-full"
                  />
                )}
                <Text className="ml-4 flex-1 text-lg font-semibold text-primary-50">
                  {retailerData.retailerName || retailerData.name}
                </Text>
              </View>
            )}

            {/* Instructions */}
            <View
              className="mb-6 rounded-2xl p-5"
              style={{ backgroundColor: ComponentColors.secondary[500] + '0A' }}
            >
              <Text className="mb-4 text-lg font-semibold text-primary-50">
                {tDeposit('movemoneyBarcodeStep')}
              </Text>

              {renderStep(1, tDeposit('movemoneyStep1'))}
              {renderStep(2, tDeposit('movemoneyStep2'))}
              {renderStep(3, tDeposit('movemoneyStep3'))}

              {/* Step 3 Disclaimer */}
              <View className="mb-4 ml-9 flex-row items-start">
                <Text className="mr-2 text-base">⚠️</Text>
                <Text className="flex-1 text-sm text-primary-50/70">
                  {tDeposit('movemoneyStep3Disclaimer')}
                </Text>
              </View>

              {renderStep(4, tDeposit('movemoneyStep4'))}
              {renderStep(5, tDeposit('movemoneyStep5'))}

              {/* Directions Button */}
              <Button
                className="mt-4 py-3"
                title={tDeposit('movemoneyBarcodeDirections')}
                onPress={handleGetDirections}
                intent="primary"
              />

              {/* See Tutorial Link */}
              <Pressable onPress={handleSeeTutorial} className="mt-4 items-center">
                <View className="flex-row items-center">
                  <Text className="mr-2 text-base">📹</Text>
                  <Text className="text-base text-primary-50" style={{ color: ComponentColors.primary[50] }}>
                    {tDeposit('movemoneyBarcodeSeeTutorial')}
                  </Text>
                </View>
              </Pressable>
            </View>
          </SafeAreaScrollView>

          {/* Bottom Buttons */}
          <View className="px-5 pb-5">
            <Button
              className="py-3"
              title={
                isCreatingDeposit || createCashDeposit.isPending
                  ? tCommon('loading')
                  : tDeposit('movemoneyDepositCreateBarcode')
              }
              onPress={handleCreateBarcode}
              intent="primary"
              disabled={isCreatingDeposit || createCashDeposit.isPending}
            />
            {(isCreatingDeposit || createCashDeposit.isPending) && (
              <View className="mt-2 items-center">
                <ActivityIndicator size="small" color={ComponentColors.primary[50]} />
              </View>
            )}
            <Button
              className="mt-3 py-3"
              title={tDeposit('movemoneyDepositCancel')}
              onPress={() => router.replace(Screens.DASHBOARD)}
              intent="secondary"
            />
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
