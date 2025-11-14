import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import CountryPickerComponent from '@/components/common/CountryPicker';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { ICountry } from 'react-native-country-select';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SelectCountryScreen() {
  const [selectedCountry, setSelectedCountry] = useState<ICountry | null>(null);
  const router = useRouter();

  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);

  const handleSelectCountry = useCallback((country: ICountry) => {
    setSelectedCountry(country);
  }, []);

  const handleContinue = useCallback(() => {
    if (!selectedCountry) return;
    router.push({
      pathname: Screens.AUTH_ONBOARDING_START,
      params: { countryCode: selectedCountry.cca2 }
    });
  }, [selectedCountry, router]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tAuth('createAccount')} />
        <View className="flex-1 items-center gap-y-6 bg-transparent px-5 pb-10 pt-4">
          <Text className="text-2xl font-medium text-white">{tAuth('selectCountry')}</Text>
          <View className="w-full">
            <CountryPickerComponent
              selectedCountry={selectedCountry}
              onChangeSelectedCountry={handleSelectCountry}
            />
          </View>
        </View>
        <View className="w-full gap-y-4 px-5 pb-5">
          <Button
            className="py-3"
            onPress={handleContinue}
            title={tAuth('continue')}
            disabled={!selectedCountry}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
