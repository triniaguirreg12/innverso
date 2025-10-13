import { TRANSLATIONS_NAMESPACES } from '@/constants/translations';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

export default function EmptyEquitiyStatus() {
  const { t: tPortfolio } = useTranslation(TRANSLATIONS_NAMESPACES.PORTFOLIO);
  return (
    <View className="flex-1 items-center justify-center py-20">
      <Text className="mb-2 text-center text-lg font-medium text-primary-50">
        {tPortfolio('noStocksFound')}
      </Text>
      <Text className="px-8 text-center text-sm text-primary-200">{tPortfolio('tryDifferentSearch')}</Text>
    </View>
  );
}
