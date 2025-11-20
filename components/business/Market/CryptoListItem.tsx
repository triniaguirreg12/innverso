import ChevronRight from '@/assets/svg/chevron-right.svg';
import { ComponentColors, cardShadow, translucentShadowColor } from '@/constants/Colors';
import { dSizeX1_25, dSizeX2_25 } from '@/constants/dimensions';
import { AvailableCrypto } from '@/lib/types/crypto';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

interface CryptoListItemProps {
  crypto: AvailableCrypto;
  onPress: (crypto: AvailableCrypto) => void;
}

export default function CryptoListItem({ crypto, onPress }: CryptoListItemProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handlePress = () => {
    console.log(crypto.name);
    onPress(crypto);
  };

  return (
    <Pressable
      accessibilityRole="button"
      onPress={handlePress}
      className="mb-2 w-full flex-row items-center rounded-2xl p-4"
      style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
    >
      <View className="mr-3 h-10 w-10 items-center justify-center overflow-hidden rounded-full">
        {!imageLoaded && (
          <View className="absolute inset-0 z-10" pointerEvents="none">
            <Skeleton colorMode="dark" width="100%" height="100%" radius={dSizeX2_25} />
          </View>
        )}
        <Image
          source={{ uri: crypto.logo }}
          style={{
            width: dSizeX2_25,
            height: dSizeX2_25
          }}
          contentFit="cover"
          onLoadEnd={() => setImageLoaded(true)}
        />
      </View>
      <View className="flex-1 flex-row items-center justify-between">
        <View className="flex-1">
          <Text className="text-lg font-medium text-primary-50" numberOfLines={1}>
            {crypto.name}
          </Text>
          <Text className="mt-1 text-sm font-normal text-primary-50" numberOfLines={1}>
            {crypto.symbol}
          </Text>
        </View>
        <ChevronRight width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.primary[50]} />
      </View>
    </Pressable>
  );
}

