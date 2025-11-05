import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useKYCStatus } from '@/lib/api/verification';
import { KYCStatus } from '@/lib/types/verification';
import { useRouter } from 'expo-router';
import LottieView from 'lottie-react-native';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ProcessingVerificationScreen() {
  const router = useRouter();
  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const { data: kycStatus, error } = useKYCStatus(true);
  console.log('KYC status:', kycStatus);

  useEffect(() => {
    if (!kycStatus) return;
    if (kycStatus.status === KYCStatus.APPROVED) {
      console.log('KYC approved, navigating to dashboard');
      router.replace(Screens.DASHBOARD);
      return;
    }

    if (kycStatus.status === KYCStatus.DECLINED) {
      console.log('KYC declined, reason:', kycStatus.reason_code);
      Alert.alert(
        tAuth('verificationDeclined'),
        kycStatus.reason_code || tAuth('verificationDeclinedMessage'),
        [
          {
            text: 'OK',
            onPress: () => {
              router.replace(Screens.AUTH_ONBOARDING_VERIFY_IDENTITY);
            }
          }
        ]
      );
      return;
    }

    // Handle resubmission requested
    if (kycStatus.status === KYCStatus.RESUBMISSION_REQUESTED) {
      console.log('KYC resubmission requested');
      Alert.alert(tAuth('verificationResubmission'), tAuth('verificationResubmissionMessage'), [
        {
          text: 'OK',
          onPress: () => {
            router.replace(Screens.AUTH_ONBOARDING_VERIFY_IDENTITY);
          }
        }
      ]);
      return;
    }

    // Status is still SUBMITTED or REVIEW, continue polling
  }, [kycStatus, router, tAuth]);

  useEffect(() => {
    if (error) {
      console.error('Error checking KYC status:', error);
      Alert.alert(tCommon('error'), tCommon('somethingWentWrong'), [
        {
          text: 'OK',
          onPress: () => {
            router.back();
          }
        }
      ]);
    }
  }, [error, router, tCommon]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tAuth('verifyYourIdentity')} buildDefaultLeading={false} />

        <View className="flex-1 items-center justify-center px-5">
          <LottieView
            source={require('@/assets/lotties/success.json')}
            autoPlay
            loop
            style={{ width: 200, height: 200 }}
          />

          <View className="mt-8 gap-y-4">
            <Text className="text-center text-2xl font-bold text-white">
              {tAuth('processingVerification')}
            </Text>
            <Text className="text-center text-base text-white opacity-80">
              {tAuth('processingVerificationMessage')}
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
