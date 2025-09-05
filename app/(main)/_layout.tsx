import React from "react";
import { View, Pressable, Text } from "react-native";
import { Slot, Link, usePathname } from "expo-router";
import { Feather } from "@expo/vector-icons";
import TabBar from "@/components/common/Tabs/TabBar";
import { ComponentColors } from "@/constants/colors";

function TabItem({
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

export default function MainLayout() {
  return (
    <View className="flex-1 bg-neutral-50">
      <View className="flex-1">
        <Slot />
      </View>
      <TabBar />
    </View>
  );
}
