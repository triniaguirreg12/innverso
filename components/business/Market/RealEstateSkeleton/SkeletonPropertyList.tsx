import { dSizeX12_5 } from '@/constants/dimensions';
import { View } from 'react-native';

import SkeletonPropertyItem from './SkeletonPropertyItem';

interface SkeletonPropertyListProps {
  rows?: number;
  height?: number;
}

export default function SkeletonPropertyList({ rows = 3, height = dSizeX12_5 }: SkeletonPropertyListProps) {
  return (
    <View className="pt-4">
      {Array.from({ length: rows }).map((_, index) => (
        <SkeletonPropertyItem key={index} height={height} />
      ))}
    </View>
  );
}
