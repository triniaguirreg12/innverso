import { View } from 'react-native';

import SkeletonPropertyItem from './SkeletonPropertyItem';

interface SkeletonPropertyListProps {
  rows?: number;
}

export default function SkeletonPropertyList({ rows = 3 }: SkeletonPropertyListProps) {
  return (
    <View className="pt-4">
      {Array.from({ length: rows }).map((_, index) => (
        <SkeletonPropertyItem key={index} />
      ))}
    </View>
  );
}
