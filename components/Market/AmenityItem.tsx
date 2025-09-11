import { AmenityItemProps } from '@/lib/types/realEstate';
import { Text, View } from 'react-native';

export default function AmenityItem({ Icon, value }: AmenityItemProps) {
  return (
    <View className="flex-row items-center">
      <Icon width={18} height={18} />
      <Text className="ml-2 text-sm text-neutral-600">{value}</Text>
    </View>
  );
}
