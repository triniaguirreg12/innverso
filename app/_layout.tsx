import background from '@/assets/images/background-1.png';
import { AuthLoadingSkeleton } from '@/components/common/AuthLoadingSkeleton';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SplashVideo } from '@/components/common/SplashVideo';
import { ComponentColors } from '@/constants/Colors';
import { useCheckAuth } from '@/lib/api/auth';
import '@/lib/i18n';
import { authActions } from '@/lib/store';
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

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)'
};

const queryClient = new QueryClient();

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
  const [hasHydrated, setHasHydrated] = useState(false);
  const { data: isUserAuthenticated, isLoading } = useCheckAuth();
  authActions.clearTokens();
  useEffect(() => {
    const timeout = setTimeout(() => setHasHydrated(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  if (!hasHydrated || isLoading) {
    return (
      <BackgroundWrapper background={background}>
        <AuthLoadingSkeleton />
      </BackgroundWrapper>
    );
  }

  const isSignedIn = isUserAuthenticated?.isAuthenticated ?? false;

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
            <Stack.Screen name="index" options={{ headerShown: false }} redirect={isSignedIn} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} redirect={!isSignedIn} />
          </Stack>
        </View>
      </View>
      <ToastProvider />
    </>
  );
}
