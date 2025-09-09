import React from 'react';
import { ScrollView, ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import { dSize } from '@/constants/dimensions';
interface SafeAreaScrollViewProps extends ScrollViewProps {
  contentContainerClassName?: string;
}

export function SafeAreaScrollView({
  children,
  contentContainerStyle,
  contentContainerClassName,
  ...rest
}: SafeAreaScrollViewProps) {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const paddingBottom = tabBarHeight + insets.bottom + dSize;

  return (
    <ScrollView
      {...rest}
      contentContainerStyle={[{ paddingBottom }, contentContainerStyle]}
      contentContainerClassName={contentContainerClassName}
    >
      {children}
    </ScrollView>
  );
}
