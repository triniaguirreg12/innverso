import { dSizeX0_5, dSizeX1_25 } from '@/constants/dimensions';
import cn from 'classnames';
import { Skeleton } from 'moti/skeleton';
import { View } from 'react-native';

interface SkeletonProfitTagProps {
  className?: string;
  rounded?: boolean;
  needsPadding?: boolean;
}

export default function SkeletonProfitTag({
  className,
  rounded = true,
  needsPadding = true
}: SkeletonProfitTagProps) {
  const containerClassName = cn('flex-row items-center justify-center', className, {
    'rounded-full': rounded,
    'rounded-md': !rounded,
    'pl-3 pr-1': needsPadding
  });

  return (
    <View className={containerClassName}>
      <Skeleton colorMode="dark" width={80} height={dSizeX1_25} radius={rounded ? 999 : dSizeX0_5} />
    </View>
  );
}
