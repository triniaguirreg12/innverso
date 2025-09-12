import PropertyAmenitiesList from '@/components/business/Market/PropertyAmenitiesList';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import Button from '@/components/common/Button';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX0_75, dSizeX0_375, dSizeX12_5 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useSelectedRealEstate } from '@/lib/api/realState/useSelectedRealEstate';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RealEstateDetailsScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { data: realEstateItem } = useSelectedRealEstate();

  const handleBuyTokensOnPress = useCallback(() => {
    router.push({
      pathname: Screens.BUY_REAL_ESTATE_TOKENS,
      params: {
        realEstateItem: JSON.stringify(realEstateItem),
        propertyId: realEstateItem?.id,
        propertyName: realEstateItem?.name,
        fractionValue: realEstateItem?.fractionValue
      }
    });
  }, [realEstateItem]);

  if (!realEstateItem) {
    return (
      <SafeAreaView className="flex-1 bg-main-background">
        <PrimaryAppBar title={tMarket('realEstateDetails')} />
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg text-neutral-500">{tMarket('noPropertyDataAvailable')}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-main-background">
      <PrimaryAppBar title={tMarket('realEstateDetails')} />
      <SafeAreaScrollView contentContainerClassName="px-5 pt-4">
        <View className="space-y-6">
          <View className="h-64 w-full overflow-hidden rounded-2xl">
            <Image
              source={{ uri: realEstateItem.image }}
              style={{
                height: '100%',
                width: '100%',
                backgroundColor: ComponentColors.backgroundGrey
              }}
              contentFit="cover"
            />
          </View>

          <View className="mt-4 flex-col justify-between gap-y-4">
            <Text className="text-base font-semibold text-neutral-900">{realEstateItem.name}</Text>
            <PropertyAmenitiesList property={realEstateItem} />
            <View className="flex-row flex-wrap gap-x-4">
              <Text className="text-base text-neutral-600">
                {tMarket('proyectFrom', { builderName: realEstateItem.builderName })}
              </Text>
              <Text className="text-base text-neutral-600">
                {tMarket('builderYearsOfExperience', {
                  yearsOfExperience: realEstateItem.builderYearsOfExperience
                })}
              </Text>
            </View>
            <Text className="text-base text-neutral-600">{realEstateItem.description}</Text>
            <Text className="text-base text-neutral-600">
              {tMarket('collectedAmount', {
                collectedAmount: realEstateItem.collectedAmount.toLocaleString()
              })}
            </Text>
            <View className="w-full flex-1 flex-row items-center gap-x-3">
              <Progress.Bar
                progress={realEstateItem.investedPercentage}
                height={dSizeX0_75}
                borderRadius={dSizeX0_375}
                color={ComponentColors.progressBar}
                unfilledColor={ComponentColors.progressBarUnfilled}
                borderWidth={0}
                width={dSizeX12_5}
              />
              <Text className="text-base text-neutral-600">
                {tMarket('investedPercentageProgress', {
                  investedPercentage: realEstateItem.investedPercentage * 100
                })}
              </Text>
            </View>
          </View>
        </View>
      </SafeAreaScrollView>
      <View className="my-4 items-center justify-center">
        <Button title={tMarket('buyTokens')} onPress={handleBuyTokensOnPress} />
      </View>
    </SafeAreaView>
  );
}
