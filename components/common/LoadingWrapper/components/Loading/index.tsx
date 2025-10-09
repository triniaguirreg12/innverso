import SpinnerSvg from '@/assets/svg/spinner.svg';
import { cx } from 'class-variance-authority';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';

export type LoadingProps = {
  className?: string;
};

export default function Loading({ className }: LoadingProps) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(withTiming(360, { duration: 1000 }), -1, false);
  }, [rotation]);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ rotate: `${rotation.value}deg` }]
    };
  });

  return (
    <View className={cx('mt-10 w-full flex-1 flex-col items-center justify-center', className)}>
      <Animated.View style={animatedStyle}>
        <SpinnerSvg />
      </Animated.View>
    </View>
  );
}
