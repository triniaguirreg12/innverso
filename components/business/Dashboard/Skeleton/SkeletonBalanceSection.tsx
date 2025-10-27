import {
  dSize,
  dSizeX0_5,
  dSizeX0_75,
  dSizeX0_375,
  dSizeX2,
  dSizeX2_75,
  dSizeX5,
  dSizeX8_75
} from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonBalanceSection() {
  return (
    <View>
      <View className="mb-3 flex-row items-center justify-between">
        <Skeleton colorMode="dark" width={dSizeX5} height={dSize} radius={dSizeX0_375} />
        <Skeleton colorMode="dark" width={dSizeX5} height={dSize} radius={dSizeX0_375} />
      </View>
      <View className="mb-3">
        <Skeleton colorMode="dark" width={dSizeX8_75} height={dSizeX2} radius={dSizeX0_5} />
      </View>
      <View className="flex-row gap-x-3">
        <View className="flex-1">
          <Skeleton colorMode="dark" width="100%" height={dSizeX2_75} radius={dSizeX0_75} />
        </View>
        <View className="flex-1">
          <Skeleton colorMode="dark" width="100%" height={dSizeX2_75} radius={dSizeX0_75} />
        </View>
      </View>
    </View>
  );
}
