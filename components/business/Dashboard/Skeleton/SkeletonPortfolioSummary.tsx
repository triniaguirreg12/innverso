import {
  dSize,
  dSizeX0_5,
  dSizeX0_25,
  dSizeX0_75,
  dSizeX1_75,
  dSizeX2,
  dSizeX2_75,
  dSizeX3_375,
  dSizeX6_25,
  dSizeX7_5,
  dSizeX12_5,
  dSizeX15
} from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonPortfolioSummary() {
  return (
    <View className="items-center gap-y-5 rounded-2xl pb-5 pt-3">
      <View className="flex-row items-center gap-x-2">
        <Skeleton colorMode="dark" width={dSizeX7_5} height={dSizeX1_75} radius={dSizeX0_5} />
      </View>
      <Skeleton colorMode="dark" width={dSizeX15} height={dSizeX3_375} radius={dSizeX0_5} />
      <Skeleton colorMode="dark" width={dSizeX6_25} height={dSizeX2} radius={dSize} />
      <Skeleton colorMode="dark" width={dSizeX12_5} height={dSizeX2_75} radius={dSizeX0_75} />
    </View>
  );
}
