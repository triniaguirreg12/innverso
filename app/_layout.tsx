import background from '@/assets/images/background-1.png';
import { AuthLoadingSkeleton } from '@/components/common/AuthLoadingSkeleton';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SplashVideo } from '@/components/common/SplashVideo';
import { ComponentColors } from '@/constants/Colors';
import { useUser } from '@/lib/api/auth/useUser';
import '@/lib/i18n';
import { authActions, useAuthStore, useIsAuthenticated } from '@/lib/store';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import * as NavigationBar from 'expo-navigation-bar';
import { Stack, useSegments } from 'expo-router';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import ToastProvider from 'toastify-react-native';

import '../global.css';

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
  const [isHydrated, setIsHydrated] = useState(false);
  const [hasNavigated, setHasNavigated] = useState(false);
  const segments = useSegments();

  // Wait for Zustand store to rehydrate from AsyncStorage
  useEffect(() => {
    const unsubscribe = useAuthStore.persist.onFinishHydration(() => {
      console.log('[LAYOUT] Store hydration finished');
      const token = authActions.getAccessToken();
      const authenticated = authActions.isAuthenticated();
      console.log('[LAYOUT] After hydration - token exists:', !!token, 'isAuthenticated:', authenticated);
      setIsHydrated(true);
    });

    // Check if already hydrated (in case the effect runs after hydration)
    if (useAuthStore.persist.hasHydrated()) {
      console.log('[LAYOUT] Store already hydrated');
      setIsHydrated(true);
    }

    return unsubscribe;
  }, []);

  // Navigate to dashboard if authenticated after hydration
  useEffect(() => {
    const firstSegment = segments[0];
    const isOnAuthScreen = firstSegment === 'auth';
    if (isHydrated && isSignedIn && !hasNavigated && !isOnAuthScreen) {
      console.log('[LAYOUT] User is authenticated, navigating to dashboard');
      setHasNavigated(true);
      // Use setTimeout to ensure navigation happens after render
      setTimeout(() => {
        router.replace('/(tabs)' as any);
      }, 100);
    }
  }, [isHydrated, isSignedIn, hasNavigated, segments]);

  console.log('[LAYOUT] Auth state - isSignedIn:', isSignedIn, 'isHydrated:', isHydrated);

  // Show loading screen while hydrating
  if (!isHydrated) {
    console.log('[LAYOUT] Waiting for hydration...');
    return (
      <BackgroundWrapper background={background}>
        <AuthLoadingSkeleton />
      </BackgroundWrapper>
    );
  }

  return <RootLayoutNav isSignedIn={isSignedIn} />;
}

function RootLayoutNav({ isSignedIn }: { isSignedIn: boolean }) {
  useEffect(() => {
    console.log('[LAYOUT] RootLayoutNav render, isSignedIn:', isSignedIn);
  }, [isSignedIn]);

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
            <Stack.Screen name="index" />
            <Stack.Screen name="auth/login" />
            <Stack.Screen name="auth/verify-otp" />
            <Stack.Screen
              name="auth/welcome"
              options={{
                gestureEnabled: false,
                headerBackVisible: false
              }}
            />
            <Stack.Screen name="auth/onboarding/start" />
            <Stack.Screen name="auth/onboarding/select-country" />
            <Stack.Screen name="auth/onboarding/enter-email" />
            <Stack.Screen
              name="auth/onboarding/personal-information"
              options={{
                gestureEnabled: false,
                headerBackVisible: false
              }}
            />
            <Stack.Screen name="auth/onboarding/operational-address" />
            <Stack.Screen
              name="auth/onboarding/verify-identity"
              options={{
                gestureEnabled: false,
                headerBackVisible: false
              }}
            />
            <Stack.Screen name="auth/onboarding/veriff-webview" />
            <Stack.Screen
              name="auth/onboarding/processing-verification"
              options={{
                gestureEnabled: false,
                headerBackVisible: false
              }}
            />

            <Stack.Protected guard={isSignedIn}>
              <Stack.Screen
                name="(tabs)"
                options={{
                  gestureEnabled: false,
                  headerBackVisible: false
                }}
              />
              <Stack.Screen name="settings" />
              <Stack.Screen name="actions/[id]" />
              <Stack.Screen name="market/crypto" />
              <Stack.Screen name="market/equities" />
              <Stack.Screen name="market/p2p" />
              <Stack.Screen name="market/real-estate" />
              <Stack.Screen name="market/purchase-confirmation" />
              <Stack.Screen name="market/crypto/[id]" />
              <Stack.Screen name="market/crypto/buy-crypto-tokens" />
              <Stack.Screen name="market/crypto/buy-crypto-tokens-confirmation" />
              <Stack.Screen name="market/real-estate/real-estate-details" />
              <Stack.Screen name="market/real-estate/buy-real-estate-tokens" />
              <Stack.Screen name="market/real-estate/buy-real-estate-tokens-confirmation" />
              <Stack.Screen name="market/stocks/[id]" />
              <Stack.Screen name="market/stocks/buy-stock-actions" />
              <Stack.Screen name="market/stocks/buy-stock-confirmation" />
              <Stack.Screen name="deposit/index" />
              <Stack.Screen name="deposit/quote" />
              <Stack.Screen name="deposit/quote-result" />
              <Stack.Screen name="deposit/koywe-webview" />
              <Stack.Screen name="deposit/bridge-webview" />
              <Stack.Screen name="deposit/receipt" />
              <Stack.Screen name="deposit/success" />
              <Stack.Screen name="withdrawal/index" />
              <Stack.Screen name="withdrawal/quote" />
              <Stack.Screen name="withdrawal/quote-result" />
            </Stack.Protected>
          </Stack>
        </View>
      </View>
      <ToastProvider />
    </>
  );
}
