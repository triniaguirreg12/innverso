import { dSize } from '@/constants/dimensions';
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs';
import React from 'react';
import { ScrollView, ScrollViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface SafeAreaScrollViewProps extends ScrollViewProps {
  contentContainerClassName?: string;
  scrollable?: boolean;
  showsVerticalScrollIndicator?: boolean;
}

export function SafeAreaScrollView({
  children,
  contentContainerStyle,
  contentContainerClassName,
  scrollable,
  showsVerticalScrollIndicator = false,
  ...rest
}: SafeAreaScrollViewProps) {
  const insets = useSafeAreaInsets();

  let tabBarHeight = 0;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    tabBarHeight = useBottomTabBarHeight();
  } catch (error) {
    tabBarHeight = 0;
  }

  const paddingBottom = tabBarHeight + insets.bottom + dSize;

  return (
    <ScrollView
      {...rest}
      scrollEnabled={scrollable}
      showsVerticalScrollIndicator={showsVerticalScrollIndicator}
      contentContainerStyle={[{ paddingBottom }, contentContainerStyle]}
      contentContainerClassName={contentContainerClassName}
    >
      {children}
    </ScrollView>
  );
}
