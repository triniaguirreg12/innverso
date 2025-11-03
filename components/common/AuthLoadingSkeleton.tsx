import { dSizeX0_5, dSizeX2, dSizeX3, dSizeX8_75 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export function AuthLoadingSkeleton() {
  return (
    <View className="flex-1 items-center justify-between bg-transparent px-5 pb-10 pt-20">
      <View className="flex-1 items-center justify-center">
        <Skeleton colorMode="dark" width={180} height={dSizeX2} radius={dSizeX0_5} />
        <View className="mt-4">
          <Skeleton colorMode="dark" width={dSizeX8_75} height={dSizeX8_75} radius={dSizeX0_5} />
        </View>
      </View>
    </View>
  );
}
