import { dSizeX0_5, dSizeX2 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonRow({ rowIndex }: { rowIndex: number }) {
  const isFirstRow = rowIndex === 0;
  return (
    <View className={`${isFirstRow ? 'mt-3' : 'mt-0'} mb-2 min-h-[55px] w-full flex-col`}>
      <Skeleton colorMode="dark" width="100%" height={dSizeX2} radius={dSizeX0_5} />
    </View>
  );
}
