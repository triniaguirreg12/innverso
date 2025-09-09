import React from 'react';
import { Pressable, Text, View } from 'react-native';

interface BaseCardProps {
  title: string;
  subtitle?: string;
  Icon?: React.FC<any>;
  iconSize?: number;
  showArrow?: boolean;
  backgroundColorClassName?: string;
  onPress?: () => void;
}

export function BaseCard({
  title,
  subtitle,
  Icon,
  iconSize = 32,
  showArrow = true,
  backgroundColorClassName = 'bg-white',
  onPress
}: BaseCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={`w-full rounded-2xl ${backgroundColorClassName} p-4`}
    >
      <View className="flex-row items-start gap-x-3">
        <View className="h-10 w-10 items-center justify-center rounded-full">
          {Icon ? <Icon height={iconSize} width={iconSize} /> : null}
        </View>
        <View className="flex-1">
          <View className="flex-row items-start justify-between">
            <Text className="text-base font-semibold text-neutral-900">{title}</Text>
          </View>
          {subtitle ? <Text className="mt-1 text-sm leading-5 text-neutral-500">{subtitle}</Text> : null}
        </View>
      </View>
    </Pressable>
  );
}

export default BaseCard;
