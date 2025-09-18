import { SplashVideo } from '@/components/common/SplashVideo';
import { ComponentColors } from '@/constants/Colors';
import '@/lib/i18n';
import { initializeTestBalanceStoreData } from '@/lib/store/utils';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import * as NavigationBar from 'expo-navigation-bar';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';

import '../global.css';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)'
};

export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font
  });
  const queryClient = new QueryClient();

  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setStyle('dark');
    }
  }, []);

  useEffect(() => {
    if (error) throw error;
  }, [error]);

  if (!loaded || !isAppReady) {
    return <SplashVideo onFinish={() => setIsAppReady(true)} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <RootLayoutNav />
    </QueryClientProvider>
  );
}

function RootLayoutNav() {
  useEffect(() => {
    initializeTestBalanceStoreData();
  }, []);

  return (
    <View className="bg-cod-gray flex-1">
      <StatusBar style="dark" />
      <Animated.View
        style={{
          flex: 1,
          backgroundColor: ComponentColors.codGray
        }}
        entering={FadeIn.duration(800)}
      >
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
      </Animated.View>
    </View>
  );
}
