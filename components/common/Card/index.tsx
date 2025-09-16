import { cardShadow, translucentShadowColor } from '@/constants/Colors';
import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

interface BaseCardProps {
  title: string;
  subtitle?: string;
  Icon?: React.FC<any>;
  iconSize?: number;
  showArrow?: boolean;
  backgroundColorClassName?: string;
  onPress?: () => void;
}

export function BaseCard({ title, subtitle, Icon, iconSize = 32, showArrow = true, onPress }: BaseCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="w-full rounded-2xl p-4"
      style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
    >
      <View className="flex-row items-start gap-x-3">
        <View className="h-10 w-10 items-center justify-center rounded-full">
          {Icon ? <Icon height={iconSize} width={iconSize} /> : null}
        </View>
        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <Text className="text-primary-50 text-base font-medium">{title}</Text>
          </View>
          {subtitle ? (
            <Text className="text-primary-50 mt-1 text-sm font-normal leading-5">{subtitle}</Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

export default BaseCard;
