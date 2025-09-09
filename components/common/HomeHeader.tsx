import BellIcon from '@/assets/svg/bell.svg';
import SettingsIcon from '@/assets/svg/settings.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_25 } from '@/constants/dimensions';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export default function HomeHeader() {
  const { t: tDashboard } = useTranslation(TRANSLATIONS_NAMESPACES.DASHBOARD);
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-x-3">
        <View className="bg-main-background h-9 w-9 items-center justify-center rounded-full">
          <Text className="text-xs font-semibold text-neutral-700">
            {tDashboard('userInitials', {
              initials: 'DS'
            })}
          </Text>
        </View>
        <Text className="text-base font-medium text-neutral-900">
          {tDashboard('welcomeMessage', {
            name: 'David'
          })}
        </Text>
      </View>
      <View className="flex-row items-center gap-x-3">
        <BellIcon
          onPress={() => console.log('bell')}
          height={dSizeX1_25}
          width={dSizeX1_25}
          color={ComponentColors.black}
        />
        <SettingsIcon
          onPress={() => console.log('settings')}
          height={dSizeX1_25}
          width={dSizeX1_25}
          color={ComponentColors.black}
        />
      </View>
    </View>
  );
}
