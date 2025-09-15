import Separator from '@/components/common/Separator';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

import { Action } from '../../types';
import { ACTION_DETAILS_SECTIONS } from './constants';

export default function ActionDetailsSection({ action }: { action: Action }) {
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);
  return (
    <View className="w-full flex-col items-center justify-center">
      {ACTION_DETAILS_SECTIONS.map(section => (
        <View key={section.name} className="mb-2 w-full flex-col items-center justify-center">
          <View className="mb-2 w-full flex-row items-center justify-between">
            <Text>{tActions(section.name)}</Text>
            <Text>{section.getter(action, action.historicalPrices[0])}</Text>
          </View>
          <Separator />
        </View>
      ))}
    </View>
  );
}
