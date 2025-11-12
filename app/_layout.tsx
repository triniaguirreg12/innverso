import background from '@/assets/images/background-1.png';
import { AuthLoadingSkeleton } from '@/components/common/AuthLoadingSkeleton';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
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
import ToastProvider from 'toastify-react-native';

import '../global.css';
import { useUser } from '@/lib/api/auth/useUser';
import { authActions, useIsAuthenticated } from '@/lib/store';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: 'index'
};

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      refetchOnWindowFocus: false,
      refetchOnReconnect: false,
      retry: 1
    }
  }
});

export default function RootLayout() {
  const [isAppReady, setIsAppReady] = useState(false);
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font
  });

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
      <RootLayoutContent />
    </QueryClientProvider>
  );
}

function RootLayoutContent() {
  const isSignedIn = useIsAuthenticated();

  return <RootLayoutNav isSignedIn={isSignedIn} />;
}

function RootLayoutNav({ isSignedIn }: { isSignedIn: boolean }) {
  useEffect(() => {
    initializeTestBalanceStoreData();
  }, []);

  return (
    <>
      <View className="flex-1 bg-cod-gray">
        <StatusBar style="dark" />
        <View
          style={{
            flex: 1,
            backgroundColor: ComponentColors.codGray
          }}
        >
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={!isSignedIn}>
              <Stack.Screen name="index" />
            </Stack.Protected>
 
            <Stack.Protected guard={isSignedIn}>
              <Stack.Screen name="(tabs)" />
              <Stack.Screen name="settings" />
              <Stack.Screen name="deposit" />
            </Stack.Protected>
          </Stack>
        </View>
      </View>
      <ToastProvider />
    </>
  );
}
