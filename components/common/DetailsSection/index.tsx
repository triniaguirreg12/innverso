import Separator from '@/components/common/Separator';
import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { Action } from '@/lib/types/actions';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export interface DetailsSectionItem<T> {
  name: string;
  getter: (item: T, historicalData: any) => string;
}

export interface DetailsSectionProps<T> {
  item: T;
  sections: DetailsSectionItem<T>[];
  getHistoricalData: (item: T) => any;
}

export default function DetailsSection<T>({ item, sections, getHistoricalData }: DetailsSectionProps<T>) {
  const { t: tActions } = useTranslation(TRANSLATIONS_NAMESPACES.ACTIONS);
  const historicalData = getHistoricalData(item);

  return (
    <View className="w-full flex-col items-center justify-center">
      {sections.map(section => (
        <View key={section.name} className="mb-3 w-full flex-col items-center justify-center">
          <View className="mb-2 w-full flex-row items-center justify-between">
            <Text className="text-md font-medium text-white">{tActions(section.name)}</Text>
            <Text className="text-md font-medium text-white">{section.getter(item, historicalData)}</Text>
          </View>
          <Separator className="bg-primary-600" />
        </View>
      ))}
    </View>
  );
}
