import ChevronRight from '@/assets/svg/chevron-right.svg';
import { ComponentColors, cardShadow, translucentShadowColor } from '@/constants/Colors';
import { dSizeX1_25, dSizeX2_25 } from '@/constants/dimensions';
import { CryptoBalance } from '@/lib/types/crypto';
import { Image } from 'expo-image';
import { Skeleton } from 'moti/skeleton';
import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

interface CryptoBalanceListItemProps {
  crypto: CryptoBalance;
  onPress: (crypto: CryptoBalance) => void;
}

const formatBalance = (balance: number, decimals: number): string => {
  const formatted = balance.toFixed(decimals);
  const withoutTrailingZeros = formatted.replace(/\.?0+$/, '');
  const numberValue = parseFloat(withoutTrailingZeros);
  
  if (numberValue % 1 === 0) {
    return numberValue.toLocaleString('en-US');
  }
  
  const parts = withoutTrailingZeros.split('.');
  const integerPart = parseFloat(parts[0] || '0').toLocaleString('en-US');
  const decimalPart = parts[1] || '';
  
  return `${integerPart}.${decimalPart}`;
};

export default function CryptoBalanceListItem({ crypto, onPress }: CryptoBalanceListItemProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handlePress = () => {
    onPress(crypto);
  };

  const formattedBalance = formatBalance(crypto.balance, crypto.decimals);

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
        <View className="mr-3 items-end">
          <Text className="text-base font-medium text-primary-50" numberOfLines={1}>
            {formattedBalance}
          </Text>
          <Text className="mt-1 text-xs font-normal text-primary-50 opacity-70" numberOfLines={1}>
            {crypto.symbol}
          </Text>
        </View>
        <ChevronRight width={dSizeX1_25} height={dSizeX1_25} color={ComponentColors.primary[50]} />
      </View>
    </Pressable>
  );
}

