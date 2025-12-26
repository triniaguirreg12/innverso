import MinusIcon from '@/assets/svg/minus-icon.svg';
import PlusIcon from '@/assets/svg/plus-icon.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX2_5 } from '@/constants/dimensions';
import { QuantitySelectorProps } from '@/lib/types/common';
import React from 'react';
import { Text, View } from 'react-native';

export default function QuantitySelector({
  value,
  onValueChange,
  min = 1,
  max = 999,
  step = 1,
  disabled = false
}: QuantitySelectorProps) {
  const handleIncrement = () => {
    if (disabled || max <= 0) return;
    const newValue = Math.min(value + step, max);
    onValueChange(newValue);
  };

  const handleDecrement = () => {
    if (disabled || min <= 0) return;
    const newValue = Math.max(value - step, min);
    onValueChange(newValue);
  };
  const isMaximumReached = value >= max;
  const isMinimumReached = value <= min;

  const isDecrementDisabled = isMinimumReached || disabled;
  const isIncrementDisabled = isMaximumReached || disabled;

  return (
    <View className="flex-row items-center justify-center rounded-full bg-secondary-500 p-1">
      <MinusIcon
        onPress={handleDecrement}
        height={dSizeX2_5}
        width={dSizeX2_5}
        color={isDecrementDisabled ? ComponentColors.disabledButtonGrey : ComponentColors.enabledButtonGrey}
      />
      <View className="mx-6 items-center">
        <Text className="text-xl font-medium text-primary-gray">{value}</Text>
      </View>
      <PlusIcon
        onPress={handleIncrement}
        height={dSizeX2_5}
        width={dSizeX2_5}
        color={isIncrementDisabled ? ComponentColors.disabledButtonGrey : ComponentColors.enabledButtonGrey}
      />
    </View>
  );
}
