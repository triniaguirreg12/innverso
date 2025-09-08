import { Link } from "expo-router";
import { Pressable, Text } from "react-native";
import { ComponentColors } from "@/constants/Colors";

export default function TabItem({
  href,
  label,
  Icon,
  active,
}: {
  href: string;
  label: string;
  Icon: React.FC<any>;
  active: boolean;
}) {
  return (
    <Link href={href as any} asChild>
      <Pressable
        accessibilityRole="button"
        className={`flex-1 items-center justify-center py-2`}
      >
        <Icon height={22} width={22} color={ComponentColors.white} />
        <Text className="mt-1 text-xs text-white">{label}</Text>
      </Pressable>
    </Link>
  );
}
