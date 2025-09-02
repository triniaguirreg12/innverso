import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView, Text } from 'react-native';


export default function MarketScreen() {
  return (
    <SafeAreaView className="flex-1 bg-neutral-50">
      <ScrollView contentContainerClassName="pb-6 px-5 pt-5 space-y-4">
       <Text>Market Screen !!!</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
