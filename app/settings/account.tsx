import background from '@/assets/images/background-1.png';
import UserIcon from '@/assets/svg/user.svg';
import WarningIcon from '@/assets/svg/warning.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { SettingsMenuItem } from '@/components/settings';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AccountScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const router = useRouter();

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tCommon('account')} />
        <View className="flex-1 gap-y-3 px-5 py-5">
          <SettingsMenuItem
            title={tCommon('personalDetails')}
            Icon={UserIcon}
            iconColor="#4B5F6F"
            iconBgColor="#EDEFF1"
            onPress={() => router.push(Screens.SETTINGS_PERSONAL_DETAILS)}
          />

          <SettingsMenuItem
            title={tCommon('deleteAccount')}
            Icon={WarningIcon}
            iconColor="#F97066"
            iconBgColor="#FEF2F2"
            onPress={() => router.push(Screens.SETTINGS_DELETE_ACCOUNT)}
          />
        </View>
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

