import { ComponentColors, cardShadow, translucentShadowColor } from '@/constants/Colors';
import React from 'react';
import { Platform, Pressable, Text, View } from 'react-native';

interface BaseCardProps {
  title: string;
  subtitle?: string;
  Icon?: React.FC<any>;
  iconSize?: number;
  showArrow?: boolean;
  backgroundColorClassName?: string;
  color?: string;
  onPress?: () => void;
}

export function BaseCard({ title, subtitle, Icon, iconSize = 20, onPress, color }: BaseCardProps) {
  const iconColor = color || ComponentColors.secondary[500];

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className="w-full rounded-2xl p-4"
      style={[{ backgroundColor: translucentShadowColor }, cardShadow]}
    >
      <View className="flex-row items-start gap-x-3">
        <View className="h-10 w-10 items-center justify-center rounded-full border border-secondary-500 bg-secondary-50">
          {Icon ? <Icon height={iconSize} width={iconSize} color={iconColor} /> : null}
        </View>
        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <Text className="text-lg font-medium text-primary-50">{title}</Text>
          </View>
          {subtitle ? (
            <Text className="mt-1 text-sm font-normal leading-5 text-primary-50">{subtitle}</Text>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

export default BaseCard;
