import SpinnerIcon from '@/assets/svg/spinner.svg';
import { dSizeX3 } from '@/constants/dimensions';
import {
  DEFAULT_LOADER_HEIGHT,
  DEFAULT_PULL_THRESHOLD,
  DEFAULT_PULL_THRESHOLD_REFRESH
} from '@/constants/refresh';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  RefreshControl,
  ScrollView,
  ScrollViewProps,
  View
} from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from 'react-native-reanimated';

interface PullToRefreshProps extends Omit<ScrollViewProps, 'bounces'> {
  children: React.ReactNode;
  onRefresh: () => Promise<void>;
  enabled?: boolean;
  pullThreshold?: number;
  pullThresholdRefresh?: number;
  loaderHeight?: number;
  useNativeRefreshControl?: boolean; // Option to use native RefreshControl on Android
}

export default function PullToRefreshWrapper({
  children,
  onRefresh,
  enabled = true,
  pullThreshold = DEFAULT_PULL_THRESHOLD,
  pullThresholdRefresh = DEFAULT_PULL_THRESHOLD_REFRESH,
  loaderHeight = DEFAULT_LOADER_HEIGHT,
  useNativeRefreshControl = Platform.OS === 'android',
  onScroll: onScrollProp,
  onScrollEndDrag: onScrollEndDragProp,
  ...scrollViewProps
}: PullToRefreshProps) {
  const [refreshing, setRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  const rotation = useSharedValue(0);
  const onScrollRef = useRef(onScrollProp);
  const onScrollEndDragRef = useRef(onScrollEndDragProp);
  const scrollViewRef = useRef<ScrollView>(null);

  // Android-specific: Track if we're in a pull gesture
  const [isPulling, setIsPulling] = useState(false);

  useEffect(() => {
    onScrollRef.current = onScrollProp;
    onScrollEndDragRef.current = onScrollEndDragProp;
  }, [onScrollProp, onScrollEndDragProp]);

  useEffect(() => {
    if (refreshing) {
      rotation.value = withRepeat(
        withTiming(360, {
          duration: 1000,
          easing: Easing.linear
        }),
        -1,
        false
      );
    } else if (pullDistance > 0) {
      cancelAnimation(rotation);
      rotation.value = (pullDistance / pullThresholdRefresh) * 360;
    } else {
      cancelAnimation(rotation);
      rotation.value = 0;
    }
  }, [pullDistance, refreshing, rotation, pullThresholdRefresh]);

  const handleRefresh = useCallback(async () => {
    if (!enabled || refreshing) return;
    setRefreshing(true);

    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
      setPullDistance(0);
      setIsPulling(false);
    }
  }, [enabled, onRefresh, refreshing]);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = event.nativeEvent.contentOffset.y;
      const contentHeight = event.nativeEvent.contentSize.height;
      const scrollViewHeight = event.nativeEvent.layoutMeasurement.height;

      // Track if we're at the top of the scroll view
      const atTop = offsetY <= 0;
      setIsAtTop(atTop);

      if (enabled && !refreshing) {
        if (Platform.OS === 'android') {
          // Android-specific handling
          if (atTop && offsetY < 0) {
            const distance = Math.abs(offsetY);
            setPullDistance(distance);
            setIsPulling(true);
          } else if (offsetY >= 0) {
            setPullDistance(0);
            setIsPulling(false);
          }
        } else {
          // iOS handling (original logic)
          if (offsetY < 0) {
            const distance = Math.abs(offsetY);
            setPullDistance(distance);
          } else if (offsetY >= 0) {
            setPullDistance(0);
          }
        }
      }

      if (onScrollRef.current) {
        onScrollRef.current(event);
      }
    },
    [refreshing, enabled]
  );

  const onScrollEndDrag = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = event.nativeEvent.contentOffset.y;

      if (enabled && !refreshing) {
        if (Platform.OS === 'android') {
          // Android-specific: Check if we pulled enough and we're at the top
          if (isPulling && pullDistance >= pullThresholdRefresh && isAtTop) {
            handleRefresh();
          } else {
            setPullDistance(0);
            setIsPulling(false);
          }
        } else {
          // iOS handling (original logic)
          if (offsetY < pullThreshold) {
            handleRefresh();
          } else {
            setPullDistance(0);
          }
        }
      }

      if (onScrollEndDragRef.current) {
        onScrollEndDragRef.current(event);
      }
    },
    [
      refreshing,
      enabled,
      pullThreshold,
      handleRefresh,
      isPulling,
      pullDistance,
      pullThresholdRefresh,
      isAtTop
    ]
  );

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }]
  }));

  const showLoader = (pullDistance > 0 || refreshing) && enabled;
  const loaderOpacity = refreshing ? 1 : Math.min(pullDistance / pullThresholdRefresh, 1);
  const loaderScale = refreshing ? 1 : Math.min((pullDistance / pullThresholdRefresh) * 1, 1);

  // Platform-specific ScrollView props
  const scrollViewPlatformProps =
    Platform.OS === 'android'
      ? {
          overScrollMode: 'always' as const,
          nestedScrollEnabled: false,
          bounces: false // Android doesn't support bounces the same way
        }
      : {
          bounces: true,
          alwaysBounceVertical: true
        };

  // If using native RefreshControl, simplify the implementation
  if (useNativeRefreshControl && enabled) {
    return (
      <ScrollView
        ref={scrollViewRef}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#ffffff']} // Android
            tintColor="#ffffff" // iOS
            progressBackgroundColor="transparent"
          />
        }
        onScroll={onScrollProp}
        onScrollEndDrag={onScrollEndDragProp}
        {...scrollViewProps}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <ScrollView
      ref={scrollViewRef}
      showsVerticalScrollIndicator={false}
      scrollEventThrottle={16}
      onScroll={onScroll}
      onScrollEndDrag={onScrollEndDrag}
      {...scrollViewPlatformProps}
      {...scrollViewProps}
    >
      {showLoader && (
        <View
          style={{
            height: refreshing ? loaderHeight : Math.min(pullDistance, loaderHeight),
            opacity: loaderOpacity
          }}
          className="items-center justify-start"
        >
          <Animated.View
            style={[
              animatedStyle,
              {
                transform: [{ scale: loaderScale }, ...(animatedStyle.transform || [])]
              }
            ]}
          >
            <SpinnerIcon width={dSizeX3} height={dSizeX3} />
          </Animated.View>
        </View>
      )}
      {children}
    </ScrollView>
  );
}
