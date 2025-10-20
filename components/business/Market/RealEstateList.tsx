import { Screens } from '@/constants/screens';
import { useSetSelectedRealEstate } from '@/lib/api/realState/useSelectedRealEstate';
import { PropertyInList } from '@/lib/types/realEstate';
import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

import RealEstateItem from './RealEstateItem';

export default function RealEstateList({ properties }: { properties: PropertyInList[] }) {
  const { setSelectedRealEstate } = useSetSelectedRealEstate();

  const handleItemPress = (item: PropertyInList) => {
    // setSelectedRealEstate(item);
    router.push(Screens.MARKET_REAL_ESTATE_DETAILS);
  };

  return (
    <View className="pt-4">
      {properties.map((item, index) => (
        <View key={item.name} className={index === 0 ? '' : 'mt-3'}>
          <RealEstateItem data={item} onPress={() => handleItemPress(item)} />
        </View>
      ))}
    </View>
  );
}
