import React from "react";
import { View } from "react-native";
import { Slot } from "expo-router";
import TabBar from "@/components/common/Tabs/TabBar";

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
