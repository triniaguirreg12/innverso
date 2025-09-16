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

  // Try to get tab bar height, but handle case where we're not in a tab navigator
  let tabBarHeight = 0;
  try {
    tabBarHeight = useBottomTabBarHeight();
  } catch (error) {
    // We're not inside a bottom tab navigator, so tab bar height is 0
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
