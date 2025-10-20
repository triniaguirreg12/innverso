import { dSizeX0_5, dSizeX2, dSizeX12_5 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonPropertyItem() {
  return (
    <View className="mb-2 w-full flex-col rounded-2xl p-2">
      <Skeleton colorMode="dark" width="100%" height={dSizeX12_5} radius={dSizeX0_5} />
    </View>
  );
}
