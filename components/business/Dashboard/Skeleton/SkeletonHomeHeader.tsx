import { dSizeX0_5, dSizeX0_25, dSizeX1_5, dSizeX1_25, dSizeX2_25, dSizeX9 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonHomeHeader() {
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-x-3">
        <Skeleton colorMode="dark" width={dSizeX2_25} height={dSizeX2_25} radius="round" />
        <Skeleton colorMode="dark" width={dSizeX9} height={dSizeX1_5} radius={dSizeX0_5} />
      </View>
    </View>
  );
}
