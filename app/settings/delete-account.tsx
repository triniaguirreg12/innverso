import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DeleteAccountScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const router = useRouter();

  const handleGoBack = () => {
    router.back();
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tCommon('deleteAccount')} />
        <View className="flex-1 justify-between px-5 py-5">
          <View className="flex-1 items-center justify-center">
            <View className="mb-6 h-32 w-32 items-center justify-center rounded-full bg-neutral-200">
              <Text className="text-5xl">⚠️</Text>
            </View>

            <Text className="mb-3 text-center text-xl font-semibold text-neutral-900">
              {tCommon('deleteAccountTitle')}
            </Text>

            <Text className="mb-6 text-center text-base text-neutral-600">{tCommon('deleteAccountDescription')}</Text>

            <View className="rounded-xl bg-white px-6 py-4">
              <Text className="text-center text-base text-neutral-700">{tCommon('deleteAccountConfirmation')}</Text>
            </View>
          </View>

          <Button title={tCommon('deleteAccountButton')} onPress={handleGoBack} intent="secondary" />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

