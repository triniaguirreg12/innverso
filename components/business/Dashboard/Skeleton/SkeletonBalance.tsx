import { dSizeX0_5, dSizeX1_5, dSizeX11_25 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

import SkeletonBalanceSection from './SkeletonBalanceSection';

export default function SkeletonBalance() {
  return (
    <>
      <View className="rounded-3xl border border-white/20 bg-black/40 p-5">
        <Skeleton colorMode="dark" width={dSizeX11_25} height={dSizeX1_5} radius={dSizeX0_5} />
        <View className="my-4 h-px w-full bg-separator" />
        <SkeletonBalanceSection />
        <View className="my-4 h-px w-full bg-separator" />
        <SkeletonBalanceSection />
      </View>
    </>
  );
}
