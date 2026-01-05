import ChevronRight from '@/assets/svg/chevron-right.svg';
import { Pressable, Text, View } from 'react-native';

interface SettingsMenuItemProps {
  title: string;
  onPress: () => void;
  Icon?: React.FC<any>;
  rightLabel?: string;
  showChevron?: boolean;
  iconColor?: string;
  iconBgColor?: string;
}

export default function SettingsMenuItem({
  title,
  onPress,
  Icon,
  rightLabel,
  showChevron = true,
  iconColor = '#4B5F6F',
  iconBgColor = '#EDEFF1'
}: SettingsMenuItemProps) {
  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center justify-between rounded-2xl bg-secondary-500 border-secondary-500 px-4 py-3.5"
      style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2 }}
    >
      <View className="flex-row items-center gap-x-3">
        {Icon && (
          <View
            className="h-11 w-11 items-center justify-center rounded-full"
            style={{ backgroundColor: iconBgColor }}
          >
            <Icon width={22} height={22} color={iconColor} />
          </View>
        )}
        <Text className="text-base font-medium text-primary-900">{title}</Text>
      </View>
      <View className="flex-row items-center gap-x-2">
        {rightLabel && <Text className="text-sm font-normal text-primary-900">{rightLabel}</Text>}
        {showChevron && <ChevronRight width={18} height={18} color="#20282F" />}
      </View>
    </Pressable>
  );
}

