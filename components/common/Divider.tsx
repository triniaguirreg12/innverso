import { View } from 'react-native';

export default function Divider({ classNameColor = 'bg-neutral-200' }: { classNameColor?: string }) {
  return <View className={`h-px w-full ${classNameColor}`} />;
}
