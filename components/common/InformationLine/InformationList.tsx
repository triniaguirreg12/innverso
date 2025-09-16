import { InformationLineProps } from '@/lib/types/common';
import React from 'react';
import { View } from 'react-native';

import InformationLine from './InformationLine';

interface InformationListProps {
  lines: InformationLineProps[];
}

export default function InformationList({ lines }: InformationListProps) {
  return (
    <View className={lines.length > 1 ? 'my-3' : ''}>
      {lines.map((item, index) => (
        <View key={item.label} className={index === 0 ? '' : 'mt-3'}>
          <InformationLine label={item.label} value={item.value} valueColor={item.valueColor} />
        </View>
      ))}
    </View>
  );
}
