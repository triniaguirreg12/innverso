import { InformationLineProps } from '@/lib/types/common';
import React from 'react';
import { Text, View } from 'react-native';

export default function InformationLine({ label, value, valueColor = 'neutral-900' }: InformationLineProps) {
  return (
    <View className="flex-row justify-between">
      <Text className="text-base font-normal text-neutral-500">{label}</Text>
      <Text className={`text-base font-normal text-${valueColor}`}>{value}</Text>
    </View>
  );
}
