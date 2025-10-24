import { dSizeX0_5, dSizeX6 } from '@/constants/dimensions';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

export default function SkeletonGraph({ height }: { height: number }) {
  return (
    <View style={{ height }} className="w-full">
      <Skeleton colorMode="dark" width="100%" height="100%" radius={dSizeX0_5} />
    </View>
  );
}
