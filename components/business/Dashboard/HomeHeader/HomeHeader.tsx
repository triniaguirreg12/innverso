import BellIcon from '@/assets/svg/bell.svg';
import SettingsIcon from '@/assets/svg/settings.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX0_5, dSizeX1_25, dSizeX1_5, dSizeX2_25, dSizeX5, dSizeX9 } from '@/constants/dimensions';
import { Screens } from '@/constants/screens';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useUser } from '@/lib/api/auth/useUser';
import { useRouter } from 'expo-router';
import { Skeleton } from 'moti/skeleton';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export default function HomeHeader() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  const { data: user, isLoading } = useUser();
  const router = useRouter();
  
  return (
    <View className="flex-row items-center justify-between">
      {isLoading ? (
        <View className="flex-row items-center gap-x-3">
          <Skeleton colorMode="dark" width={dSizeX2_25} height={dSizeX2_25} radius="round" />
          <Skeleton colorMode="dark" width={dSizeX9} height={dSizeX1_5} radius={dSizeX0_5} />
        </View>
      ) : (
        <View className="flex-row items-center gap-x-3">
          <View className="h-9 w-9 items-center justify-center rounded-full bg-white">
            <Text className="text-md font-semibold text-neutral-700">
              {tDashboard('userInitials', {
                initials: `${user?.details?.first_name?.charAt(0).toUpperCase()}${user?.details?.last_name?.charAt(0).toUpperCase()}`
              })}
            </Text>
          </View>
          <Text className="text-xl font-medium text-primary-50">
            {tDashboard('welcomeMessage', {
              name: user?.details?.first_name
            })}
          </Text>
        </View>
      )}
      <View className="flex-row items-center gap-x-3">
        <BellIcon
          onPress={() => console.log('bell')}
          height={dSizeX1_25}
          width={dSizeX1_25}
          color={ComponentColors.white}
        />
        <SettingsIcon
          onPress={() => router.push(Screens.SETTINGS)}
          height={dSizeX1_25}
          width={dSizeX1_25}
          color={ComponentColors.white}
        />
      </View>
    </View>
  );
}
