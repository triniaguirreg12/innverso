import { InformationLineProps } from '@/lib/types/common';
import React from 'react';
import { Text, View } from 'react-native';

export default function InformationLine({ label, value, valueColor = 'neutral-900' }: InformationLineProps) {
  return (
    <View className="flex-row justify-between px-3">
      <Text className="text-primary-50 text-base font-medium">{label}</Text>
      <Text className={`text-primary-50 text-base font-medium text-${valueColor}`}>{value}</Text>
    </View>
  );
}
