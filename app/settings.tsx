import background from '@/assets/images/background-1.png';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import Button from '@/components/common/Button';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useUser } from '@/lib/api/auth/useUser';
import { authActions } from '@/lib/store/authStore';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Alert, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const router = useRouter();
  const { data: user } = useUser({ enabled: false });

  const handleLogout = () => {
    Alert.alert(
      tCommon('logout'),
      tCommon('logoutConfirmation'),
      [
        {
          text: tCommon('close'),
          style: 'cancel'
        },
        {
          text: tCommon('logout'),
          style: 'destructive',
          onPress: () => {
            router.replace(Screens.AUTH_INDEX);
            authActions.clearTokens();
          }
        }
      ]
    );
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tCommon('settings')} />
        <View className="flex-1 items-center gap-y-6 bg-transparent px-5 pb-10 pt-8">
          <View className="w-full rounded-2xl bg-white/10 p-5">
            <Text className="text-lg font-semibold text-white">
              {user?.details?.first_name} {user?.details?.last_name}
            </Text>
            <Text className="mt-1 text-sm text-neutral-300">
              {user?.phone}
            </Text>
          </View>

          <View className="w-full flex-1 gap-y-4" />
        </View>

        <View className="w-full gap-y-4 px-5 pb-5">
          <Button
            className="py-3"
            onPress={handleLogout}
            title={tCommon('logout')}
            intent="secondary"
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

