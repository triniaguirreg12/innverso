import ChevronRight from '@/assets/svg/chevron-right.svg';
import { ComponentColors, cardShadow, translucentShadowColor } from '@/constants/Colors';
import { dSizeX0_75, dSizeX0_375, dSizeX1_25, dSizeX12_5 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { RealEstateItemProps } from '@/lib/types/realEstate';
import { getPropertyDetails } from '@/utils/realEstate';
import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';

import ProfitTag from '../../common/ProfitTag';

export default function RealEstateItem({ data, onPress }: RealEstateItemProps) {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [detailsHeight, setDetailsHeight] = useState<number | null>(null);
  const imageHeight = useMemo(() => detailsHeight ?? 140, [detailsHeight]);
  const propertyDetails = getPropertyDetails(data, tMarket);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="mb-2 w-full flex-row rounded-2xl p-3"
      style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
    >
      <View className="mr-2 h-36 w-32 overflow-hidden" style={{ height: imageHeight }}>
        <Image
          source={{ uri: data.image }}
          style={{
            height: '100%',
            width: '100%',
            backgroundColor: ComponentColors.backgroundGrey
          }}
          contentFit="cover"
        />
      </View>

      <View className="flex-1 flex-col gap-y-1" onLayout={e => setDetailsHeight(e.nativeEvent.layout.height)}>
        <View className="flex-row items-center justify-between pb-2">
          <Text className="text-base font-medium text-primary-50">{data.name}</Text>
          <ChevronRight width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.primary[50]} />
        </View>

        {propertyDetails.map((detail, idx) => (
          <Text key={idx} className="pb-1 text-xs font-medium text-primary-50">
            {detail}
          </Text>
        ))}

        <View className="w-full flex-row items-center gap-x-3 py-3">
          <Progress.Bar
            progress={data.investedPercentage}
            height={dSizeX0_75}
            borderRadius={dSizeX0_375}
            color={ComponentColors.secondary[500]}
            unfilledColor={ComponentColors.secondary[50]}
            borderWidth={0}
            width={dSizeX12_5}
          />
          <Text className="text-xs font-medium text-primary-50">
            {tMarket('investedPercentageProgress', { investedPercentage: data.investedPercentage * 100 })}
          </Text>
        </View>

        <ProfitTag
          className="p self-start py-1 pr-3"
          profit={data.expectedYearlyRate}
          label={tMarket('annual')}
        />
      </View>
    </Pressable>
  );
}
