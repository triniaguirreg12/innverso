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

export default function KadoWebViewScreen() {
  const router = useRouter();
  const { t: tWithdrawal } = useTranslation(TRANSLATIONS_NAMESPACES.WITHDRAWAL);
  const { kadoUrl, amount, currency } = useLocalSearchParams<{
    kadoUrl?: string;
    amount?: string;
    currency?: string;
  }>();
  const [isLoading, setIsLoading] = useState(true);

  const webviewUrl = kadoUrl || 'https://www.google.com';

  const handleWebViewNavigationStateChange = useCallback(
    (navState: any) => {
      const url = navState.url.toLowerCase();

      console.log('Kado WebView navigation:', url);

      // Check for success callback from Kado
      if (url.includes('success=true') || url.includes('/success')) {
        router.replace({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tWithdrawal('withdrawalConfirmationTitle') || 'Withdrawal Successful',
            confirmationDescriptionText: tWithdrawal('withdrawalConfirmationDescription', {
              amount: amount,
              currency: currency
            }),
            status: PurchaseStatus.SUCCESS
          }
        });
      }

      // Check for failure/cancellation callback from Kado
      if (url.includes('success=false') || url.includes('/failure') || url.includes('/cancel')) {
        router.replace({
          pathname: Screens.PURCHASE_CONFIRMATIONS,
          params: {
            confirmationTitleText: tWithdrawal('withdrawalFailed') || 'Withdrawal Failed',
            confirmationDescriptionText: tWithdrawal('withdrawalFailedDescription') || 'The withdrawal could not be completed',
            status: PurchaseStatus.ERROR
          }
        });
      }
    },
    [router, tWithdrawal, amount, currency]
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
        <PrimaryAppBar title={tWithdrawal('withdrawalTitle') || 'Withdrawal'} />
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
              console.error('Kado WebView error: ', nativeEvent);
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

