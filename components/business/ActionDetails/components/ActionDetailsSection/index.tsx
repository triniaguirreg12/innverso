import Separator from '@/components/common/Separator';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Action } from '@/lib/types/actions';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import { ACTION_DETAILS_SECTIONS } from './constants';

export default function ActionDetailsSection({ action }: { action: Action }) {
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);
  return (
    <View className="w-full flex-col items-center justify-center">
      {ACTION_DETAILS_SECTIONS.map(section => (
        <View key={section.name} className="mb-3 w-full flex-col items-center justify-center">
          <View className="mb-2 w-full flex-row items-center justify-between">
            <Text className="text-md font-medium text-white">{tActions(section.name)}</Text>
            <Text className="text-md font-medium text-white">
              {section.getter(action, action.historicalPrices[0])}
            </Text>
          </View>
          <Separator className="bg-primary-600" />
        </View>
      ))}
    </View>
  );
}
