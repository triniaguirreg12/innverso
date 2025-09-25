import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Dimensions, ScrollView, TouchableOpacity, View } from 'react-native';

interface ImageCarouselProps {
  images: string[];
  height?: number;
}

const { width: screenWidth } = Dimensions.get('window');

export default function ImageCarousel({ images, height = 256 }: ImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollViewRef = React.useRef<ScrollView>(null);

  const goToSlide = (index: number) => {
    if (index < 0 || index >= images.length) return;
    const containerWidth = screenWidth;
    const targetX = index * containerWidth;
    scrollViewRef.current?.scrollTo({ x: targetX, animated: true });
    setCurrentIndex(index);
  };

  const handleScroll = (event: any) => {
    const containerWidth = screenWidth;
    const contentOffsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / containerWidth);
    if (index !== currentIndex && index >= 0 && index < images.length) {
      setCurrentIndex(index);
    }
  };

  if (!images || images.length === 0) {
    return (
      <View className="space-y-2">
        <View className="overflow-hidden rounded-lg bg-gray-800" style={{ height }}>
          <View className="flex-1 bg-gray-200" />
        </View>
      </View>
    );
  }

  return (
    <View className="w-full flex-col gap-y-3">
      <View className="w-full overflow-hidden rounded-lg" style={{ height }}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={handleScroll}
          scrollEventThrottle={16}
          contentContainerStyle={{ width: screenWidth * images.length }}
          decelerationRate="fast"
          snapToInterval={screenWidth}
          snapToAlignment="start"
        >
          {images.map((imageUri, index) => (
            <View key={index} style={{ width: screenWidth }}>
              <Image
                source={{ uri: imageUri }}
                className="w-full"
                style={{
                  height: '100%'
                }}
                contentFit="cover"
              />
            </View>
          ))}
        </ScrollView>
      </View>

      {images.length > 1 && (
        <View className="flex-row justify-center space-x-2">
          {images.map((_, index) => (
            <TouchableOpacity key={index} onPress={() => goToSlide(index)} className="p-1">
              <View
                className={`h-2 rounded-full ${
                  index === currentIndex ? 'w-3 bg-primary-500' : 'w-2 bg-primary-100'
                }`}
              />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}
