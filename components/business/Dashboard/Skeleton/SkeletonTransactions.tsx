import { dSizeX0_5, dSizeX1_375, dSizeX8_75 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

import SkeletonTransactionItem from './SkeletonTransactionItem';

export default function SkeletonTransactions() {
  return (
    <>
      <View className="rounded-3xl border border-white/20 bg-black/40">
        <View className="px-5 py-4">
          <Skeleton colorMode="dark" width={dSizeX8_75} height={dSizeX1_375} radius={dSizeX0_5} />
        </View>
        <View className="h-px w-full bg-separator" />
        <View className="px-5 py-2">
          <SkeletonTransactionItem />
          <SkeletonTransactionItem />
          <SkeletonTransactionItem />
        </View>
      </View>
    </>
  );
}
