import background from '@/assets/images/background-1.png';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { ComponentColors } from '@/constants/Colors';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function WelcomeScreen() {
  const router = useRouter();
  const { t: tAuth } = useTranslation(TRANSLATIONS_NAMESPACES.AUTH);
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);

  const handleGoToDashboard = useCallback(() => {
    router.replace(Screens.DASHBOARD);
  }, [router]);

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <View className="flex-1 items-center justify-center px-5">
          <View
            style={{
              width: 120,
              height: 120,
              borderRadius: 60,
              backgroundColor: ComponentColors.green[500],
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 32
            }}
          >
            <Text style={{ fontSize: 64, color: ComponentColors.white }}>✓</Text>
          </View>

          <Text className="mb-4 text-center text-3xl font-bold text-white">{tAuth('welcomeTitle')}</Text>

          <Text className="mb-8 text-center text-base text-gray-400">{tAuth('welcomeSubtitle')}</Text>
        </View>

        <View className="px-5 pb-5">
          <Button className="py-3" onPress={handleGoToDashboard} title={tAuth('goToDashboard')} />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}
