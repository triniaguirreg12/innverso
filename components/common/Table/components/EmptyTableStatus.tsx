import { Text, View } from 'react-native';

export interface EmptyComponentProps {
  title: string;
  description: string;
}

export default function EmptySearchComponent({ title, description }: EmptyComponentProps) {
  return (
    <View className="flex-1 items-center justify-center py-20">
      <Text className="mb-2 text-center text-lg font-medium text-primary-50">{title}</Text>
      <Text className="px-8 text-center text-sm text-primary-200">{description}</Text>
    </View>
  );
}
