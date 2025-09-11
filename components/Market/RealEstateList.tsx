import { Screens } from '@/constants/screens';
import { useSetSelectedRealEstate } from '@/lib/api/realState/useSelectedRealEstate';
import { RealEstateProps } from '@/lib/types/realEstate';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import Divider from '../common/Divider';
import RealEstateItem from './RealEstateItem';

export default function RealEstateList({ properties }: RealEstateProps) {
  const { setSelectedRealEstate } = useSetSelectedRealEstate();

  const handleItemPress = (item: RealEstateProps['properties'][0]) => {
    setSelectedRealEstate(item);
    router.push(Screens.MARKET_REAL_ESTATE_DETAILS);
  };

  return (
    <View className="px-1 pt-4">
      {properties.map((item, index) => (
        <View key={item.name} className={index === 0 ? '' : 'mt-3'}>
          <RealEstateItem data={item} onPress={() => handleItemPress(item)} />
          <Divider />
        </View>
      ))}
    </View>
  );
}
