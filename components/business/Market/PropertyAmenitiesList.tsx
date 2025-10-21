import BedIcon from '@/assets/svg/bed.svg';
import CarIcon from '@/assets/svg/car.svg';
import ClockIcon from '@/assets/svg/clock.svg';
import CurrencyIcon from '@/assets/svg/currency.svg';
import PieChartIcon from '@/assets/svg/pie-chart.svg';
import SpaceIcon from '@/assets/svg/space.svg';
import ToiletIcon from '@/assets/svg/toilet.svg';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { PropertyAmenitiesListProps } from '@/lib/types/realEstate';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

import AmenityItem from './AmenityItem';

export default function PropertyAmenitiesList({ property }: PropertyAmenitiesListProps) {
  const { t: tMarket } = useTranslation(TRANSLATIONS_NAMESPACES.MARKET);

  const amenities = [
    {
      icon: CurrencyIcon,
      value: tMarket('amountUsd', { amount: property.totalValueToFinance.toLocaleString() })
    },
    {
      icon: SpaceIcon,
      value: tMarket('proyectSize', { proyectSize: property.squaredMeters })
    },
    {
      icon: BedIcon,
      value: property.bedrooms.toString()
    },
    {
      icon: ToiletIcon,
      value: property.bathrooms.toString()
    },
    {
      icon: CarIcon,
      value: property.parkingSpaces.toString()
    },
    {
      icon: ClockIcon,
      value: tMarket('months', { months: property.expectedTimeToFinish })
    },
    {
      icon: PieChartIcon,
      value: tMarket('fractions', { fractions: property.totalFractions })
    }
  ];

  return (
    <View className="mb-3">
      <View className="flex-row flex-wrap gap-x-4 gap-y-4">
        {amenities.map((amenity, index) => (
          <AmenityItem key={index} Icon={amenity.icon} value={amenity.value} />
        ))}
      </View>
    </View>
  );
}
