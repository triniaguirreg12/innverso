import ChevronLeft from '@/assets/svg/chevron-left.svg';
import { ComponentColors } from '@/constants/Colors';
import { PrimaryAppBarProps } from '@/lib/types/navigation';
import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export function PrimaryAppBar({
  title,
  subtitle,
  Leading,
  Trailing,
  buildDefaultLeading = true,
  leadingSize = 18,
  onPop,
  onPopNavigate
}: PrimaryAppBarProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onPopNavigate) onPopNavigate();
    if (onPop) {
      onPop();
      return;
    }
    router.back();
  };

  return (
    <View className="items-center justify-center px-5 py-1">
      <View className="absolute left-5 flex-row items-center">
        {buildDefaultLeading ? (
          <Pressable accessibilityRole="button" onPress={handleBack} hitSlop={10} className="p-2">
<<<<<<< HEAD
            <ChevronLeft height={leadingSize} width={leadingSize} color={ComponentColors.primary['50']} />
=======
            <ChevronLeft height={leadingSize} width={leadingSize} color={ComponentColors.primary[50]} />
>>>>>>> 10e054641fefc7d3d750d43c1a816daf5c35e1bf
          </Pressable>
        ) : null}
        {Leading}
      </View>
      <View className="px-10">
        <Text className="text-center text-lg font-bold text-primary-50">{title}</Text>
        {subtitle ? <Text className="mt-0.5 text-center text-sm text-neutral-500">{subtitle}</Text> : null}
      </View>
      <View className="absolute right-5 top-1/2 -translate-y-1/2">{Trailing}</View>
    </View>
  );
}

export default PrimaryAppBar;
