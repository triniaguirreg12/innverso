import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { EMAIL_REGEX } from '@/constants/auth';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useUpdateSoftUser } from '@/lib/api/auth';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Toast } from 'toastify-react-native';

function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export default function EnterEmailScreen() {
  const [email, setEmail] = useState('');
  const router = useRouter();
  const { countryCode } = useLocalSearchParams<{ countryCode: string }>();
  const { mutateAsync: updateSoftUser, isPending: isUpdating } = useUpdateSoftUser();

  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);

  const isEmailValid = useMemo(() => isValidEmail(email), [email]);

  const handleContinue = useCallback(async () => {
    if (!isEmailValid) return;

    try {
      await updateSoftUser({ email: email.trim(), country_code: countryCode });

      router.push({
        pathname: Screens.AUTH_ONBOARDING_OPERATIONAL_ADDRESS,
        params: { countryCode }
      });
    } catch (error: any) {
      console.error('Error updating email:', error);

      // Try to parse structured error
      try {
        const errorData = JSON.parse(error.message);

        // Handle email already exists error
        if (errorData.type === 'emailConflict') {
          Toast.error(tAuth('emailAlreadyInUse'));
          return;
        }

        // Handle other structured errors
        if (errorData.type === 'customLogicError' || errorData.type === 'patchSoftUserError') {
          Toast.error(errorData.message || tAuth('error'));
          return;
        }

        // Generic error with details
        Toast.error(errorData.message || tAuth('error'));
        return;
      } catch (e) {
        // Not a structured JSON error, show generic error
        console.error('Error is not structured JSON');
        Toast.error(error.message || tAuth('error'));
      }
    }
  }, [email, isEmailValid, updateSoftUser, router, countryCode, tAuth]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar buildDefaultLeading={false} title={tAuth('createAccount')} />
            <View className="flex-1 items-center gap-y-6 bg-transparent px-5 pb-10 pt-4">
              <Text className="text-2xl font-medium text-white">{tAuth('enterEmail')}</Text>
              <BaseInput
                className="py-2"
                hint={tAuth('email')}
                value={email}
                onChangeText={setEmail}
                roundedSize="lg"
                keyboardType="email-address"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
              />
            </View>
            <View className="w-full gap-y-4 px-5 pb-5">
              <Button
                className="py-3"
                onPress={handleContinue}
                title={isUpdating ? tAuth('updatingEmail') : tAuth('continue')}
                disabled={!isEmailValid || isUpdating}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
