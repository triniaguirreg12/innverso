import { Pressable, Text } from "react-native";

export default function BaseButton({
  title,
  color = "bg-[#343434]",
  onPress,
}: {
  title: string;
  color?: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      className={`flex-1 items-center justify-center rounded-full py-3 ${color}`}
    >
      <Text className="text-sm font-semibold text-white">{title}</Text>
    </Pressable>
  );
}
