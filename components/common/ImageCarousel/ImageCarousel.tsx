import SkeletonPropertyList from '@/components/business/Market/RealEstateSkeleton/SkeletonPropertyList';
import { ComponentColors } from '@/constants/Colors';
import {
  DOT_MIDDLE_WIDTH,
  DOT_START_WIDTH,
  OPACITY_ACTIVE,
  SCROLL_DECELERATION_RATE,
  SCROLL_EVENT_THROTTLE
} from '@/constants/carousel';
import { Image } from 'expo-image';
import React, { useRef, useState } from 'react';
import { Animated, Dimensions, ScrollView, TouchableOpacity, View } from 'react-native';

interface ImageCarouselProps {
  images: string[];
  height?: number;
  aspectRatio?: number;
}

const { width: screenWidth } = Dimensions.get('window');

const AnimatedScrollView = Animated.createAnimatedComponent(ScrollView);

export default function ImageCarousel({ images, height, aspectRatio }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [carouselWidth, setCarouselWidth] = useState(screenWidth);
  const [loadedCount, setLoadedCount] = useState(0);

  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef<ScrollView>(null);

  const carouselHeight = aspectRatio ? carouselWidth / aspectRatio : height || 256;
  const totalImages = images?.length ?? 0;
  const isLoading = totalImages === 0 || loadedCount < 1;

  const goToSlide = (index: number) => {
    if (index < 0 || index >= images.length) return;
    const targetX = index * carouselWidth;
    scrollViewRef.current?.scrollTo({ x: targetX, animated: true });
  };

  const handleScroll = Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
    useNativeDriver: false
  });

  const handleMomentumScrollEnd = (event: any) => {
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / carouselWidth);
    if (index !== currentIndex && index >= 0 && index < images.length) {
      setCurrentIndex(index);
    }
  };

  const onLayout = (event: any) => {
    const { width } = event.nativeEvent.layout;
    setCarouselWidth(width);
  };

  const contentContainerStyle = { width: carouselWidth * images.length };
  if (!images || totalImages === 0) {
    return (
      <View className="space-y-2">
        <View className="overflow-hidden rounded-lg bg-gray-800" style={{ height: carouselHeight }}>
          <View className="flex-1 bg-gray-200" />
        </View>
      </View>
    );
  }

  return (
    <View className="w-full flex-col gap-y-3">
      <View
        className="w-full overflow-hidden rounded-lg"
        style={{ height: carouselHeight }}
        onLayout={onLayout}
      >
        {isLoading && (
          <View className="absolute inset-0" pointerEvents="none">
            <SkeletonPropertyList rows={1} height={carouselHeight} />
          </View>
        )}

        <AnimatedScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          scrollEventThrottle={SCROLL_EVENT_THROTTLE}
          contentContainerStyle={contentContainerStyle}
          decelerationRate={SCROLL_DECELERATION_RATE}
          snapToInterval={carouselWidth}
          snapToAlignment="start"
          bounces={false}
          overScrollMode="never"
          scrollEnabled={true}
          directionalLockEnabled={true}
        >
          {images.map((imageUri, index) => (
            <View key={index} style={{ width: carouselWidth }}>
              <Image
                source={{ uri: imageUri }}
                className="w-full"
                style={{
                  height: '100%'
                }}
                contentFit="cover"
                onLoadEnd={() => setLoadedCount(count => count + 1)}
              />
            </View>
          ))}
        </AnimatedScrollView>
      </View>
      {images.length > 1 && (
        <View className="flex-row justify-center space-x-2">
          {images.map((_, index) => {
            const inputRange = [
              (index - 1) * carouselWidth,
              index * carouselWidth,
              (index + 1) * carouselWidth
            ];

            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [DOT_START_WIDTH, DOT_MIDDLE_WIDTH, DOT_START_WIDTH],
              extrapolate: 'clamp'
            });

            const backgroundColor = scrollX.interpolate({
              inputRange,
              outputRange: [
                ComponentColors.secondary[100],
                ComponentColors.secondary[500],
                ComponentColors.secondary[100]
              ],
              extrapolate: 'clamp'
            });

            return (
              <TouchableOpacity
                key={index}
                onPress={() => goToSlide(index)}
                className="p-1"
                activeOpacity={OPACITY_ACTIVE}
              >
                <Animated.View
                  className="h-2 rounded-full"
                  style={{
                    width: dotWidth,
                    backgroundColor
                  }}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </View>
  );
}
