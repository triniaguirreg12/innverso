import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import PhoneInputComponent from '@/components/common/PhoneInput/PhoneInput';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useSendOtp } from '@/lib/api/auth/useLogin';
import i18n from '@/lib/i18n';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, Text, TouchableWithoutFeedback, View } from 'react-native';
import { ICountry, isValidPhoneNumber } from 'react-native-international-phone-number';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
  const [selectedCountry, setSelectedCountry] = useState<null | ICountry>(null);
  const [inputValue, setInputValue] = useState<string>('');
  const router = useRouter();

  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const { mutateAsync: sendOtp, isPending } = useSendOtp();
  const handleInputValue = useCallback((phoneNumber: string) => {
    setInputValue(phoneNumber);
  }, []);

  const handleSelectedCountry = useCallback((country: ICountry) => {
    setSelectedCountry(country);
  }, []);

  const handleSendLogin = useCallback(async () => {
    if (!selectedCountry || !inputValue) return;

    const dialCode = selectedCountry.idd.root + (selectedCountry.idd.suffixes[0] || '');
    const fullPhoneNumber = `${dialCode}${inputValue}`;
    const formattedPhoneNumber = fullPhoneNumber.replaceAll(' ', '');
    try {
      await sendOtp({
        phoneNumber: formattedPhoneNumber,
        language: i18n.language,
        partnerId: process.env.EXPO_PUBLIC_PARTNER_ID || ''
      });

      await new Promise(resolve => setTimeout(resolve, 100));
      router.push({ pathname: Screens.AUTH_VERIFY_OTP, params: { phoneNumber: formattedPhoneNumber } });
    } catch (error) {
      throw new Error('Error sending OTP', { cause: error });
    }
  }, [inputValue, selectedCountry, router, sendOtp]);

  const isPhoneValid =
    selectedCountry && inputValue ? isValidPhoneNumber(inputValue, selectedCountry) : false;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View className="flex-1">
            <PrimaryAppBar title={tCommon('logIn')} />
            <View className="flex-1 items-center gap-y-6 bg-transparent px-5 pb-10 pt-4">
              <Text className="text-2xl font-medium text-white">{tCommon('welcomeToInnverso')}</Text>
              <View className="w-full">
                <PhoneInputComponent
                  inputValue={inputValue}
                  onChangePhoneNumber={handleInputValue}
                  selectedCountry={selectedCountry}
                  onChangeSelectedCountry={handleSelectedCountry}
                />
              </View>
            </View>
            <View className="w-full gap-y-4 px-5 pb-5">
              <Button
                className="py-3"
                onPress={handleSendLogin}
                title={isPending ? tCommon('sendingOtp') : tCommon('continue')}
                disabled={!isPhoneValid || isPending}
              />
            </View>
          </View>
        </TouchableWithoutFeedback>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
