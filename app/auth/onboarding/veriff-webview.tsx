import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function VeriffWebViewScreen() {
  const router = useRouter();
  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { verificationUrl } = useLocalSearchParams<{ verificationUrl: string }>();

  const handleWebViewNavigationStateChange = useCallback((navState: any) => {
    const url = navState.url.toLowerCase();
    if (url === process.env.EXPO_PUBLIC_VERIFF_URL) {
      router.replace(Screens.AUTH_ONBOARDING_PROCESSING_VERIFICATION);
    }
  }, []);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tAuth('verifyYourIdentity')} buildDefaultLeading={false} />

        {verificationUrl && (
          <WebView
            source={{ uri: verificationUrl }}
            style={{ flex: 1 }}
            onLoadStart={() => console.log('Veriff WebView loading started')}
            onLoadEnd={() => console.log('Veriff WebView loading ended')}
            onNavigationStateChange={handleWebViewNavigationStateChange}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
          />
        )}
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
