import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRequestVerification } from '@/lib/api/verification';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function VerifyIdentityScreen() {
  const router = useRouter();
  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { mutateAsync: requestVerification, isPending } = useRequestVerification();
  const [isVerifying, setIsVerifying] = useState(false);

  const handleStartVerification = useCallback(async () => {
    try {
      setIsVerifying(true);

      const response = await requestVerification({
        skipChecks: true,
        partner_id: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });
      console.log('Verification URL:', response?.verification?.url);
      if (!response?.verification?.url) {
        throw new Error('No verification URL received from backend');
      }

      setIsVerifying(false);

      router.push({
        pathname: Screens.AUTH_ONBOARDING_VERIFF_WEBVIEW,
        params: { verificationUrl: response.verification.url }
      });
    } catch (error) {
      setIsVerifying(false);
      console.error('Verification error:', error);

      Alert.alert(
        tCommon('error') || 'Error',
        tCommon('somethingWentWrong') || 'Algo salió mal. Por favor intenta de nuevo.'
      );
    }
  }, [requestVerification, router, tCommon]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tAuth('verifyYourIdentity')} />
        <ScrollView
          className="flex-1 bg-transparent"
          contentContainerStyle={{ flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="flex-1 items-center justify-center px-5 py-8">
            <LottieView
              source={require('@/assets/lotties/identity.json')}
              autoPlay
              loop={false}
              style={{ width: 300, height: 300 }}
            />

            <View className="mt-8 gap-y-5 px-4">
              <Text className="text-center text-base text-white">{tAuth('verifyDescriptionFirst')}</Text>
              <Text className="text-center text-base text-white">{tAuth('verifyDescriptionSecond')}</Text>
              <Text className="text-center text-base text-white">{tAuth('verifyDescriptionThird')}</Text>
              <Text className="text-center text-base text-white">{tAuth('verifyDescriptionFourth')}</Text>
            </View>
          </View>
        </ScrollView>

        <View className="w-full px-5 pb-5">
          <Button
            className="py-3"
            onPress={handleStartVerification}
            title={tAuth('startVerification')}
            disabled={isPending || isVerifying}
            loading={isPending || isVerifying}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
