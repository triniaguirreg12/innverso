import { Link } from "expo-router";
import { Pressable, Text } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ComponentColors } from "@/constants/colors";

export default function TabItem({
  href,
  label,
  icon,
  active,
}: {
  href: string;
  label: string;
  icon: React.ComponentProps<typeof Feather>["name"];
  active: boolean;
}) {
  return (
    <Link href={href as any} asChild>
      <Pressable
        accessibilityRole="button"
        className={`flex-1 items-center justify-center py-2`}
      >
        <Feather name={icon} size={22} color={ComponentColors.white} />
        <Text className="mt-1 text-xs text-white">{label}</Text>
      </Pressable>
    </Link>
  );
}
