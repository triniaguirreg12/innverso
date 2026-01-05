import background from '@/assets/images/background-1.png';
import GlobeIcon from '@/assets/svg/globe.svg';
import LogoutIcon from '@/assets/svg/logout.svg';
import QuestionIcon from '@/assets/svg/question-circle.svg';
import UserIcon from '@/assets/svg/user.svg';
import { PrimaryAppBar } from '@/components/common/AppBar/PrimaryAppBar';
import BackgroundWrapper from '@/components/common/BackgroundWrapper';
import { AvatarSelector, LanguageSelector, SettingsMenuItem } from '@/components/settings';
import { Links } from '@/constants/links';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useUser } from '@/lib/api/auth/useUser';
import { authActions } from '@/lib/store/authStore';
import { useLocale } from '@/lib/store/settingsStore';
import { useQueryClient } from '@tanstack/react-query';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function SettingsScreen() {
  const { t: tCommon } = useTranslation(TRANSLATIONS_NAMESPACES.COMMON);
  const router = useRouter();
  const { data: user, refetch } = useUser();
  const queryClient = useQueryClient();
  const locale = useLocale();
  const [isLanguageSelectorVisible, setIsLanguageSelectorVisible] = useState(false);

  const links = Links[locale];

  const handleLogout = () => {
    Alert.alert(tCommon('logout'), tCommon('logoutConfirmation'), [
      {
        text: tCommon('cancel'),
        style: 'cancel'
      },
      {
        text: tCommon('logout'),
        style: 'destructive',
        onPress: () => {
          authActions.clearTokens();
          queryClient.clear();
          router.replace(Screens.AUTH_INDEX);
        }
      }
    ]);
  };

  const handleOpenHelpCenter = () => {
    Linking.openURL(links.helpCenter);
  };

  const handleOpenTerms = () => {
    Linking.openURL(links.terms);
  };

  const handleOpenPrivacy = () => {
    Linking.openURL(links.privacy);
  };

  const handleAvatarUpdated = () => {
    refetch();
  };

  return (
    <BackgroundWrapper background={background}>
      <SafeAreaView className="flex-1 bg-transparent">
        <PrimaryAppBar title={tCommon('more')} />
        <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false}>
          <View className="items-center py-6">
            <AvatarSelector avatarUrl={user?.details?.avatar} onAvatarUpdated={handleAvatarUpdated} />
          </View>

          <View className="gap-y-3">
            <SettingsMenuItem
              title={tCommon('account')}
              Icon={UserIcon}
              iconColor="#4B5F6F"
              iconBgColor="#EDEFF1"
              onPress={() => router.push(Screens.SETTINGS_ACCOUNT)}
            />

            <SettingsMenuItem
              title={tCommon('language')}
              Icon={GlobeIcon}
              iconColor="#D4AF36"
              iconBgColor="#FBF7EB"
              rightLabel={locale === 'es' ? tCommon('spanish') : tCommon('english')}
              onPress={() => setIsLanguageSelectorVisible(true)}
            />

            <SettingsMenuItem
              title={tCommon('helpCenter')}
              Icon={QuestionIcon}
              iconColor="#65C17F"
              iconBgColor="#F0F9F2"
              onPress={handleOpenHelpCenter}
            />

            <SettingsMenuItem
              title={tCommon('logout')}
              Icon={LogoutIcon}
              iconColor="#F97066"
              iconBgColor="#FEF2F2"
              onPress={handleLogout}
              showChevron={false}
            />
          </View>

          <View className="mt-8 items-center gap-y-4 pb-8">
            <Pressable onPress={handleOpenTerms}>
              <Text className="text-sm text-secondary-500 underline">{tCommon('termsAndConditions')}</Text>
            </Pressable>
            <Pressable onPress={handleOpenPrivacy}>
              <Text className="text-sm text-secondary-500 underline">{tCommon('privacyPolicy')}</Text>
            </Pressable>
          </View>
        </ScrollView>

        <LanguageSelector visible={isLanguageSelectorVisible} onClose={() => setIsLanguageSelectorVisible(false)} />
      </SafeAreaView>
    </BackgroundWrapper>
  );
}

