import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import LoadingWrapper from '@/components/common/LoadingWrapper';
import { PurchaseStatus } from '@/constants/purchase';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useCreateBridgeKYC } from '@/lib/api/deposit';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

export default function BridgeWebViewScreen() {
  const router = useRouter();
  const { t: tDeposit } = useTranslation(TRANSLATIONS_NAMESPACES.DEPOSIT);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { depositUrl, amount, currency } = useLocalSearchParams<{
    depositUrl?: string;
    amount?: string;
    currency?: string;
  }>();
  const [isLoading, setIsLoading] = useState(true);
  const [hasProcessedCallback, setHasProcessedCallback] = useState(false);
  const createBridgeKYC = useCreateBridgeKYC();

  const webviewUrl = depositUrl || 'https://www.google.com';

  // Extract signed_agreement_id from URL
  const extractSignedAgreementId = (url: string): string | null => {
    try {
      const urlObj = new URL(url);
      return urlObj.searchParams.get('signed_agreement_id');
    } catch {
      return null;
    }
  };

  const handleWebViewNavigationStateChange = useCallback(
    (navState: any) => {
      const url = navState.url.toLowerCase();

      // Check for signed_agreement_id callback (terms acceptance)
      if (url.includes('signed_agreement_id') && !hasProcessedCallback) {
        const signedAgreementId = extractSignedAgreementId(navState.url);
        if (signedAgreementId) {
          setHasProcessedCallback(true);
          handleTermsAccepted(signedAgreementId);
          return;
        }
      }

      // Check for success callback from Bridge (deposit completion)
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
    [router, tDeposit, amount, currency, hasProcessedCallback]
  );

  const handleTermsAccepted = async (signedAgreementId: string) => {
    try {
      await createBridgeKYC.mutateAsync({ signedAgreementId });

      // After successful KYC creation, navigate back to quote screen to create quote
      router.replace({
        pathname: Screens.DEPOSIT_QUOTE,
        params: {
          provider: 'BRIDGE',
          methodType: 'BANK',
          amount: amount || '0',
          currency: currency || 'USD'
        }
      });
    } catch (error: any) {
      Alert.alert(tCommon('error'), tDeposit('failedToCreateBridgeKyc') || error.message);
      setHasProcessedCallback(false);
    }
  };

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
