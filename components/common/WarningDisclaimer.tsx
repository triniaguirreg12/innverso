import WarningIcon from '@/assets/svg/warning.svg';
import { ComponentColors } from '@/constants/Colors';
import { dSizeX1_5 } from '@/constants/dimensions';
import { Text, View } from 'react-native';

export default function WarningDisclaimer({ Icon, message }: { Icon: React.FC<any>; message: string }) {
  return (
    <View
      className="bg-warning-background flex-row items-start justify-between rounded-md p-4"
      style={{ borderLeftWidth: 3, borderLeftColor: ComponentColors.yellow[400] }}
    >
      <Icon
        width={dSizeX1_5}
        height={dSizeX1_5}
        color={ComponentColors.yellow[400]}
        style={{ marginTop: 2 }}
      />
      <Text className="text-primary-50 ml-3 flex-1 text-sm font-normal">{message}</Text>
    </View>
  );
}
