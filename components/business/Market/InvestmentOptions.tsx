import BaseCard from '@/components/common/Card';
import React from 'react';
import { View } from 'react-native';

interface InvestmentOptionItem {
  key: string;
  title: string;
  subtitle: string;
  Icon?: React.FC<any>;
  iconSize?: number;
  color?: string;
  onPress?: () => void;
}

interface InvestmentOptionsProps {
  options: InvestmentOptionItem[];
}

export function InvestmentOptions({ options }: InvestmentOptionsProps) {
  return (
    <View className="px-5 pt-4">
      {options.map((item, index) => (
        <View key={item.key} className={index === 0 ? '' : 'mt-3'}>
          <BaseCard title={item.title} subtitle={item.subtitle} Icon={item.Icon} iconSize={item.iconSize} color={item.color} onPress={item.onPress} />
        </View>
      ))}
    </View>
  );
}

export default InvestmentOptions;
