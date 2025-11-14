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
        <View className="w-full gap-y-4 px-5 py-5">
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

