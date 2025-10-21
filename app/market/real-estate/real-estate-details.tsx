import background from '@/assets/images/background-1.png';
import PropertyAmenitiesList from '@/components/business/Market/PropertyAmenitiesList';
import SkeletonPropertyList from '@/components/business/Market/RealEstateSkeleton/SkeletonPropertyList';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import ImageCarousel from '@/components/common/ImageCarousel';
import { SafeAreaScrollView } from '@/components/common/SafeAreaScrollView';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX0_75, dSizeX0_375, dSizeX12_5, dSizeX28 } from '@/constants/dimensions';
import { PROPERTY_IMAGE_ASPECT_RATIO } from '@/constants/images';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useProperty } from '@/lib/api/realState';
import { router, useLocalSearchParams } from 'expo-router';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import * as Progress from 'react-native-progress';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RealEstateDetailsScreen() {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const { propertyId } = useLocalSearchParams<{ propertyId: string }>();

  const {
    isLoading,
    isFetching,
    data: property
  } = useProperty({
    variables: { id: Number(propertyId) }
  } as any);

  if (isLoading || isFetching || !property) {
    return (
      <BackgroundWrapper background={background}>
        <SafeAreaView className="flex-1 bg-transparent">
          <PrimaryAppBar title={tMarket('realEstateDetails')} />
          <SkeletonPropertyList rows={1} height={dSizeX28} />
        </SafeAreaView>
      </BackgroundWrapper>
    );
  }

  const {
    images,
    name,
    description,
    builderName,
    builderYearsOfExperience,
    totalValueToFinance,
    financedPercentage,
    id,
    pricePerFraction
  } = property;

  const handleBuyTokensOnPress = () => {
    router.push({
      pathname: Screens.BUY_REAL_ESTATE_TOKENS,
      params: {
        realEstateItem: JSON.stringify(property),
        propertyId: id,
        propertyName: name,
        fractionValue: pricePerFraction
      }
    });
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tMarket('realEstateDetails')} />
        <SafeAreaScrollView contentContainerClassName="px-10 pt-10">
          <View>
            <ImageCarousel images={images} aspectRatio={PROPERTY_IMAGE_ASPECT_RATIO} />
            <View className="mt-8 flex-col justify-between">
              <Text className="mb-4 text-base font-medium text-primary-50">{name}</Text>
              <PropertyAmenitiesList property={property} />
              <View className="mb-3 flex-row flex-wrap gap-x-4">
                {!!builderName && (
                  <Text className="text-sm font-medium text-primary-50">
                    {tMarket('proyectFrom', { builderName })}
                  </Text>
                )}
                {!!builderYearsOfExperience && (
                  <Text className="text-sm font-medium text-primary-50">
                    {tMarket('builderYearsOfExperience', { yearsOfExperience: builderYearsOfExperience })}
                  </Text>
                )}
              </View>
              <Text className="mb-6 text-sm font-medium text-primary-50">{description}</Text>
              <Text className="mb-3 text-sm font-medium text-primary-50">
                {tMarket('collectedAmount', { collectedAmount: totalValueToFinance.toLocaleString() })}
              </Text>

              <View className="w-full flex-row items-center gap-x-3">
                <Progress.Bar
                  progress={financedPercentage / 100}
                  height={dSizeX0_75}
                  borderRadius={dSizeX0_375}
                  color={ComponentColors.secondary[500]}
                  unfilledColor={ComponentColors.secondary[50]}
                  borderWidth={0}
                  width={dSizeX12_5}
                />
                <Text className="text-sm font-medium text-primary-50">
                  {tMarket('financedPercentageProgress', { financedPercentageProgress: financedPercentage })}
                </Text>
              </View>
            </View>
          </View>
        </SafeAreaScrollView>

        <View className="px-7 pb-4">
          <Button className="py-5" title={tMarket('buyTokens')} onPress={handleBuyTokensOnPress} />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
