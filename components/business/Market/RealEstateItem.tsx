import ChevronRight from '@/assets/svg/chevron-right.svg';
import { ComponentColors, cardShadow, translucentShadowColor } from '@/constants/Colors';
import { dSizeX0, dSizeX0_5, dSizeX0_75, dSizeX0_375, dSizeX1_25, dSizeX12_5 } from '@/constants/dimensions';
import { PROPERTY_IMAGE_ASPECT_RATIO } from '@/constants/images';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { RealEstateItemProps } from '@/lib/types/realEstate';
import { getPropertyDetails } from '@/utils/realEstate';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';

import ProfitTag from '../../common/ProfitTag/ProfitTag';
import RealEstateItemDetailsLine from './RealEstateItemDetailsLine';

export default function RealEstateItem({ data, onPress }: RealEstateItemProps) {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const propertyDetails = getPropertyDetails(data, tMarket);
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mb-2 w-full flex-col rounded-2xl p-4"
      style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
    >
      <View className="mb-4 w-full" style={{ aspectRatio: PROPERTY_IMAGE_ASPECT_RATIO }}>
        <Image
          source={{ uri: data.firstImage }}
          style={{
            width: '100%',
            height: '100%'
          }}
          contentFit="cover"
          onLoadEnd={() => setImageLoaded(true)}
        />
        {!imageLoaded && (
          <View className="absolute inset-0 z-10" pointerEvents="none">
            <Skeleton colorMode="dark" width="100%" height="100%" radius={dSizeX0} />
          </View>
        )}
      </View>
      <View className="flex-1 flex-col gap-y-2">
        <View className="flex-row items-center justify-between pb-2">
          <Text className="text-base font-semibold text-primary-50" numberOfLines={2}>
            {data.name}
          </Text>
          <ChevronRight width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.primary[50]} />
        </View>

        <View className="flex-col gap-y-2 pr-10">
          <RealEstateItemDetailsLine
            leftValue={propertyDetails.builderName}
            rightValue={propertyDetails.builderYearsOfExperience}
          />
          <RealEstateItemDetailsLine
            leftValue={propertyDetails.investingAmount}
            rightValue={propertyDetails.proyectSize}
          />
          <RealEstateItemDetailsLine
            leftValue={propertyDetails.fractions}
            rightValue={propertyDetails.fractionValue}
          />
        </View>

        <View className="w-full flex-row items-center gap-x-3 py-4">
          <Progress.Bar
            progress={data.financedPercentage / 100}
            height={dSizeX0_75}
            borderRadius={dSizeX0_375}
            color={ComponentColors.secondary[500]}
            unfilledColor={ComponentColors.secondary[50]}
            borderWidth={0}
            width={dSizeX12_5}
          />
          <Text className="text-xs font-medium text-primary-50">
            {tMarket('financedPercentageProgress', { financedPercentageProgress: data.financedPercentage })}
          </Text>
        </View>

        <ProfitTag
          className="p self-start py-1 pr-3"
          profit={data.estimatedYield}
          label={tMarket('annual')}
        />
      </View>
    </Pressable>
  );
}
