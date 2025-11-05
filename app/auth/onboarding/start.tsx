import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import PhoneInputComponent from '@/components/common/PhoneInput/PhoneInput';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useSendOtp } from '@/lib/api/login/useLogin';
import i18n from '@/lib/i18n';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { ICountry, getCountryByCca2, isValidPhoneNumber } from 'react-native-international-phone-number';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function StartRegisterScreen() {
  const [inputValue, setInputValue] = useState<string>('');
  const { countryCode: operationalCountryCode } = useLocalSearchParams<{ countryCode: string }>();
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(() => {
    if (operationalCountryCode) {
      const country = getCountryByCca2(operationalCountryCode);
      return country || null;
    }
    return null;
  });
  const router = useRouter();

  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);

  const { mutateAsync: sendOtp, isPending } = useSendOtp();
  const handleInputValue = useCallback((phoneNumber: string) => {
    setInputValue(phoneNumber);
  }, []);

  const handleSelectedCountry = useCallback((country: ICountry) => {
    setSelectedCountry(country);
  }, []);

  const handleSendRegisterStart = useCallback(async () => {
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
      router.push({
        pathname: Screens.AUTH_VERIFY_OTP,
        params: { isRegister: 'true', phoneNumber: formattedPhoneNumber, countryCode: operationalCountryCode }
      });
    } catch (error) {
      throw new Error('Error starting registration', { cause: error });
    }
  }, [inputValue, selectedCountry, router]);

  const isPhoneValid =
    selectedCountry && inputValue ? isValidPhoneNumber(inputValue, selectedCountry) : false;

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tAuth('createAccount')} />
        <View className="flex-1 items-center gap-y-6 bg-transparent px-5 pb-10 pt-4">
          <Text className="text-2xl font-medium text-white">{tAuth('enterPhoneNumber')}</Text>
          <View className="w-full">
            <PhoneInputComponent
              inputValue={inputValue}
              onChangePhoneNumber={handleInputValue}
              selectedCountry={selectedCountry}
              onChangeSelectedCountry={handleSelectedCountry}
              defaultCountryCode={operationalCountryCode}
            />
          </View>
        </View>
        <View className="w-full gap-y-4 px-5 pb-5">
          <Button
            className="py-3"
            onPress={handleSendRegisterStart}
            title={isPending ? tAuth('sendingOtp') : tAuth('continue')}
            disabled={!isPhoneValid || isPending}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
