import Button from '@/components/common/Button';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

export default function BuySellButtons() {
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);
  return (
    <View className="mb-8 w-full flex-row items-center justify-center gap-x-3">
      <View className="flex-1">
        <Button className="flex-1" intent="secondary" title={tActions('buy')} onPress={() => {}}></Button>
      </View>
      <View className="flex-1">
        <Button className="flex-1" title={tActions('sell')} onPress={() => {}}></Button>
      </View>
    </View>
  );
}
