import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_125 } from '@/constants/dimensions';
import { AmenityItemProps } from '@/lib/types/realEstate';
import { Text, View } from 'react-native';

export default function AmenityItem({ Icon, value }: AmenityItemProps) {
  return (
    <View className="flex-row items-center">
      <Icon width={dSizeX1_125} height={dSizeX1_125} color={ComponentColors.primary[300]} />
      <Text className="text-primary-300 ml-2 text-sm">{value}</Text>
    </View>
  );
}
