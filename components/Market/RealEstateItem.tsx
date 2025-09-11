import ChevronRight from '@/assets/svg/chevron-right.svg';
import { ComponentColors } from '@/constants/Colors';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { RealEstateItemProps } from '@/lib/types/realEstate';
import { Image } from 'expo-image';
import React, { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, Text, View } from 'react-native';
import * as Progress from 'react-native-progress';

import ProfitTag from '../common/ProfitTag';

export default function RealEstateItem({ data, onPress }: RealEstateItemProps) {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);
  const [detailsHeight, setDetailsHeight] = useState<number | null>(null);
  const imageHeight = useMemo(() => detailsHeight ?? 140, [detailsHeight]);
  return (
    <Pressable onPress={onPress} className="relative mb-2 w-full flex-row rounded-2xl bg-main-background p-1">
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
        <View className="flex-row items-center justify-between">
          <Text className="text-base font-semibold text-neutral-900">{data.name}</Text>
          <ChevronRight width={20} height={20} />
        </View>

        <Text className="text-sm text-neutral-500">
          {tMarket('proyectFrom', { builderName: data.builderName })}
        </Text>
        <Text className="text-sm text-neutral-500">
          {tMarket('builderYearsOfExperience', { yearsOfExperience: data.builderYearsOfExperience })}
        </Text>
        <Text className="text-sm text-neutral-500">
          {tMarket('fullProyectPrice', { investingAmount: data.investingAmount })}
        </Text>
        <Text className="text-sm text-neutral-500">
          {tMarket('proyectSize', { proyectSize: data.proyectSize })}
        </Text>
        <Text className="text-sm text-neutral-500">
          {tMarket('fractions', { fractions: data.fractions })}
        </Text>
        <Text className="text-sm text-neutral-500">
          {tMarket('investFrom', { fractionValue: data.fractionValue })}
        </Text>

        <View className="w-full flex-row items-center gap-x-3">
          <Progress.Bar
            progress={data.investedPercentage}
            height={12}
            borderRadius={6}
            color={ComponentColors.progressBar}
            unfilledColor={ComponentColors.progressBarUnfilled}
            borderWidth={0}
          />
          <Text className="text-base text-neutral-600">
            {tMarket('investedPercentageProgress', { investedPercentage: data.investedPercentage * 100 })}
          </Text>
        </View>

        <ProfitTag className="self-start" profit={data.expectedYearlyRate} label={tMarket('annual')} />
      </View>
    </Pressable>
  );
}
