import TabBar from '@/components/common/Tabs/TabBar';
import { Slot } from 'expo-router';
import React from 'react';
import { View } from 'react-native';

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
