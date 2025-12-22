import background from '@/assets/images/background-1.png';
import { ResendOtpTimer } from '@/components/auth/ResendOtpTimer';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { PinCodeInput } from '@/components/common/PinCodeInput/PinCodeInput';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useVerifyOtp } from '@/lib/api/auth/useLogin';
import { useUser } from '@/lib/api/auth/useUser';
import { useBalance } from '@/lib/api/balance';
import { authActions } from '@/lib/store';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OtpScreen() {
  const { phoneNumber, isRegister, countryCode } = useLocalSearchParams<{
    phoneNumber: string;
    isRegister: string;
    countryCode: string;
  }>();
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const { mutateAsync: verifyOtp, isPending } = useVerifyOtp();
  const { refetch: refetchUser } = useUser({ enabled: false });
  const { refetch: refetchBalance } = useBalance(undefined, false);
  const [otpValue, setOtpValue] = useState('');
  const [otpError, setOtpError] = useState<string | undefined>();

  const handleOtpChange = useCallback(
    (value: string) => {
      setOtpValue(value);
      if (otpError) {
        setOtpError(undefined);
      }
    },
    [otpError]
  );

  const handleResendSuccess = useCallback(() => {
    setOtpValue('');
    setOtpError(undefined);
  }, []);

  const handleResendError = useCallback((error: string) => {
    setOtpError(error);
  }, []);

  const handleVerifyOtp = useCallback(async () => {
    try {
      const response = await verifyOtp({
        otp: otpValue,
        partnerId: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      if (response.success) {
        const accessToken = authActions.getAccessToken();
        if (accessToken) {
          authActions.setAccessToken(accessToken);
        }
        await refetchUser();
        
        if (!isRegister) {
          await refetchBalance();
        }
        
        await new Promise(resolve => setTimeout(resolve, 100));
        router.replace({
          pathname: isRegister ? Screens.AUTH_ONBOARDING_ENTER_EMAIL : Screens.DASHBOARD,
          params: { countryCode }
        });
      } else {
        setOtpError(tCommon('invalidOtp'));
      }
    } catch (error) {
      setOtpError(tCommon('invalidOtp'));
    }
  }, [otpValue, verifyOtp, refetchUser, refetchBalance, isRegister, tCommon]);

  const isButtonDisabled = isPending || otpValue.length !== 6;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tCommon('verifyYourPhone')} />
            <View className="flex-1 items-center gap-y-6 bg-transparent px-5 pb-10 pt-4">
              <Text className="text-2xl font-medium text-white">{tCommon('verifyYourPhone')}</Text>
              <View className="w-full flex-col items-start gap-y-6 p-3 px-2">
                <Text className="text-lg font-normal text-white">{tCommon('otpDescription')}</Text>
                <PinCodeInput value={otpValue} onChanged={handleOtpChange} error={otpError} />
              </View>
              <View className="flex-col items-center gap-y-2">
                <Text className="text-lg font-normal text-white">{tCommon('otpNotReceived')}</Text>
                {phoneNumber && (
                  <ResendOtpTimer
                    phoneNumber={phoneNumber}
                    onResendSuccess={handleResendSuccess}
                    onError={handleResendError}
                  />
                )}
              </View>
            </View>
            <View className="w-full gap-y-4 px-5 pb-5">
              <Button
                className="py-3"
                onPress={handleVerifyOtp}
                title={isPending ? tCommon('verifyingOtp') : tCommon('continue')}
                disabled={isButtonDisabled}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
