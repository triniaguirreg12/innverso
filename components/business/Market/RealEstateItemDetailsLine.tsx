import React from 'react';
import { Text, View } from 'react-native';

interface RealEstateItemDetailsLineProps {
  leftValue?: string;
  rightValue?: string;
}

export default function RealEstateItemDetailsLine({ leftValue, rightValue }: RealEstateItemDetailsLineProps) {
  return (
    <View className="flex-row items-center justify-between">
      {leftValue && (
        <Text className="text-xs font-medium text-primary-50" numberOfLines={1}>
          {leftValue}
        </Text>
      )}
      {rightValue && (
        <Text className="mr-2 text-xs font-medium text-primary-50" numberOfLines={1}>
          {rightValue}
        </Text>
      )}
    </View>
  );
}
