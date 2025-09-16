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
    if (disabled) return;
    const newValue = Math.min(value + step, max);
    onValueChange(newValue);
  };

  const handleDecrement = () => {
    if (disabled) return;
    const newValue = Math.max(value - step, min);
    onValueChange(newValue);
  };

  const isDecrementDisabled = false; // TODO: add disabled state
  const isIncrementDisabled = false; // TODO: add disabled state

  return (
    <View className="bg-secondary-500 flex-row items-center justify-center rounded-full p-1">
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
