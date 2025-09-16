import homeBackground from '@/assets/images/background-1.png';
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
import { ImageBackground, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RealEstateDetailsScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { data: realEstateItem } = useSelectedRealEstate();

  const realEstate = realEstateItem!;

  const handleBuyTokensOnPress = useCallback(() => {
    router.push({
      pathname: Screens.BUY_REAL_ESTATE_TOKENS,
      params: {
        realEstateItem: JSON.stringify(realEstate),
        propertyId: realEstate.id,
        propertyName: realEstate.name,
        fractionValue: realEstate.fractionValue
      }
    });
  }, [realEstate]);

  return (
    <View className="bg-cod-gray flex-1">
      <ImageBackground
        source={homeBackground}
        className="absolute inset-0"
        resizeMode="cover"
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
      />
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('realEstateDetails')} />
        <SafeAreaScrollView contentContainerClassName="px-10 pt-4">
          <View className="space-y-6">
            <View className="h-64 overflow-hidden">
              <Image
                source={{ uri: realEstate.image }}
                style={{
                  height: '100%',
                  width: '100%',
                  backgroundColor: ComponentColors.backgroundGrey
                }}
                contentFit="cover"
              />
            </View>

            <View className="mt-4 flex-col justify-between gap-y-4">
              <Text className="text-base font-medium text-primary-50">{realEstate.name}</Text>
              <PropertyAmenitiesList property={realEstate} />
              <View className="flex-row flex-wrap gap-x-4">
                <Text className="text-sm font-medium text-primary-50">
                  {tMarket('proyectFrom', { builderName: realEstate.builderName })}
                </Text>
                <Text className="text-sm font-medium text-primary-50">
                  {tMarket('builderYearsOfExperience', {
                    yearsOfExperience: realEstate.builderYearsOfExperience
                  })}
                </Text>
              </View>
              <Text className="text-sm font-medium text-primary-50">{realEstate.description}</Text>
              <Text className="text-sm font-medium text-primary-50">
                {tMarket('collectedAmount', {
                  collectedAmount: realEstate.collectedAmount.toLocaleString()
                })}
              </Text>
              <View className="w-full flex-1 flex-row items-center gap-x-3">
                <Progress.Bar
                  progress={realEstate.investedPercentage}
                  height={dSizeX0_75}
                  borderRadius={dSizeX0_375}
                  color={ComponentColors.secondary[500]}
                  unfilledColor={ComponentColors.secondary[50]}
                  borderWidth={0}
                  width={dSizeX12_5}
                />
                <Text className="text-sm font-medium text-primary-50">
                  {tMarket('investedPercentageProgress', {
                    investedPercentage: realEstate.investedPercentage * 100
                  })}
                </Text>
              </View>
            </View>
          </View>
        </SafeAreaScrollView>
        <View className="px-7 pb-4">
          <Button className="py-5" title={tMarket('buyTokens')} onPress={handleBuyTokensOnPress} />
        </View>
      </SafeAreaView>
    </View>
  );
}
