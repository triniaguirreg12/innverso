import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { BaseInput } from '@/components/common/Input/BaseInput';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EnterEmailScreen() {
  const [email, setEmail] = useState('');
  const router = useRouter();
  const { countryCode } = useLocalSearchParams<{ countryCode: string }>();

  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);

  const handleContinue = useCallback(() => {
    router.push({
      pathname: Screens.AUTH_ONBOARDING_OPERATIONAL_ADDRESS,
      params: { countryCode }
    });
  }, [router, countryCode]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar buildDefaultLeading={false} title={tAuth('createAccount')} />
        <View className="flex-1 items-center gap-y-6 bg-transparent px-5 pb-10 pt-4">
          <Text className="text-2xl font-medium text-white">{tAuth('enterEmail')}</Text>
          <BaseInput
            className="py-2"
            hint={tAuth('email')}
            value={email}
            onChangeText={setEmail}
            roundedSize="lg"
          />
        </View>
        <View className="w-full gap-y-4 px-5 pb-5">
          <Button className="py-3" onPress={handleContinue} title={tAuth('continue')} />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
