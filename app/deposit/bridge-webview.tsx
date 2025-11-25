import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import LoadingWrapper from '@/components/common/LoadingWrapper';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function BridgeWebViewScreen() {
  const router = useRouter();
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { depositUrl, amount, currency } = useLocalSearchParams<{
    depositUrl?: string;
    amount?: string;
    currency?: string;
  }>();
  const [isLoading, setIsLoading] = useState(true);

  const webviewUrl = depositUrl || 'https://www.google.com';

  const handleWebViewNavigationStateChange = useCallback(
    (navState: any) => {
      const url = navState.url.toLowerCase();

      console.log('Bridge WebView navigation:', url);

      // Check for success callback from Bridge
      if (url.includes('success=true') || url.includes('/success') || url.includes('completed')) {
        router.replace({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tDeposit('depositConfirmationTitle', {
              amount: amount,
              currency: currency
            }),
            confirmationDescriptionText: tDeposit('depositConfirmationDescription'),
            status: PurchaseStatus.SUCCESS
          }
        });
      }

      // Check for failure/cancellation callback from Bridge
      if (url.includes('success=false') || url.includes('/failure') || url.includes('/cancel')) {
        router.replace({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tDeposit('depositFailedTitle'),
            confirmationDescriptionText: tDeposit('depositFailedDescription'),
            status: PurchaseStatus.ERROR
          }
        });
      }
    },
    [router, tDeposit, amount, currency]
  );

  const handleLoadStart = () => {
    setIsLoading(true);
  };

  const handleLoadEnd = () => {
    setIsLoading(false);
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tDeposit('depositTitle')} />
        <View className="flex-1">
          {isLoading && (
            <View className="absolute z-10 h-full w-full">
              <LoadingWrapper loading={true}>
                <View />
              </LoadingWrapper>
            </View>
          )}
          <WebView
            source={{ uri: webviewUrl }}
            style={{ flex: 1 }}
            originWhitelist={['*']}
            onLoadStart={handleLoadStart}
            onLoadEnd={handleLoadEnd}
            onError={syntheticEvent => {
              const { nativeEvent } = syntheticEvent;
              console.error('Bridge WebView error: ', nativeEvent);
            }}
            onNavigationStateChange={handleWebViewNavigationStateChange}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            startInLoadingState={true}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

