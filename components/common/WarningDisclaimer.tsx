import WarningIcon from '@/assets/svg/warning.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_5 } from '@/constants/dimensions';
import { Text, View } from 'react-native';

export default function WarningDisclaimer({ Icon, message }: { Icon: React.FC<any>; message: string }) {
  return (
    <View
      className="flex-row items-start justify-between rounded-md bg-white p-4"
      style={{ borderLeftWidth: 3, borderLeftColor: '#CBD5E1' }}
    >
      <Icon
        width={dSizeX1_5}
        height={dSizeX1_5}
        color={ComponentColors.blueBayoux}
        style={{ marginTop: 2 }}
      />
      <Text className="ml-3 flex-1 text-sm font-normal text-black">{message}</Text>
    </View>
  );
}
