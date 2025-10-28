import { dSizeX10 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonPieChart() {
  return (
    <View className="mb-6 w-full flex-col items-center justify-center rounded-xl bg-primary-500/20 px-5 py-4">
      <View className="items-center justify-center py-4">
        <Skeleton colorMode="dark" width={dSizeX10} height={dSizeX10} radius="round" />
      </View>
    </View>
  );
}
