import { dSizeX3, dSizeX5, dSizeX6, dSizeX12_5 } from '@/constants/dimensions';
import { View } from 'react-native';

import SkeletonPropertyItem from '../../Market/RealEstateSkeleton/SkeletonPropertyItem';

export default function SkeletonActionPage() {
  return (
    <View className="flex-1 flex-col items-start justify-start px-4 py-4">
      <SkeletonPropertyItem height={dSizeX6} />
      <SkeletonPropertyItem height={dSizeX12_5} />
      <SkeletonPropertyItem height={dSizeX3} />
      <SkeletonPropertyItem height={dSizeX5} />
      <SkeletonPropertyItem height={dSizeX6} />
      <SkeletonPropertyItem height={dSizeX6} />
    </View>
  );
}
