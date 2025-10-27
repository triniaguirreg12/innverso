import {
  dSize,
  dSizeX0_25,
  dSizeX0_75,
  dSizeX0_375,
  dSizeX1_5,
  dSizeX4_375,
  dSizeX5,
  dSizeX7_5
} from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonTransactionItem() {
  return (
    <View className="flex-row items-center gap-x-3 py-3">
      <Skeleton colorMode="dark" width={dSizeX1_5} height={dSizeX1_5} radius={dSizeX0_25} />
      <View className="flex-1 flex-col gap-y-2">
        <View className="flex-row items-center justify-between">
          <Skeleton colorMode="dark" width={dSizeX7_5} height={dSize} radius={dSizeX0_375} />
          <Skeleton colorMode="dark" width={dSizeX5} height={dSize} radius={dSizeX0_375} />
        </View>
        <View className="flex-row items-center justify-between">
          <Skeleton colorMode="dark" width={dSizeX5} height={dSizeX0_75} radius={dSizeX0_375} />
          <Skeleton colorMode="dark" width={dSizeX4_375} height={dSizeX5} radius={dSizeX0_375} />
        </View>
      </View>
    </View>
  );
}
