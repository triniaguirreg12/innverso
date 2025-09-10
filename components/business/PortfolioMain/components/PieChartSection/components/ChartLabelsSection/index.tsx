import { PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA } from '@/components/business/PortfolioMain/constants';
import { Text, View } from 'react-native';

export interface ChartLabelsSectionProps {
  data: typeof PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA;
}

export default function ChartLabelsSection({ data }: ChartLabelsSectionProps) {
  return (
    <View className="w-full flex-row flex-wrap items-start bg-menu-item-active py-4">
      {data.map((item, index) => {
        return (
          <View key={`${item.name}-${index}`} className="flex-row items-center bg-menu-item-active px-4 py-2">
            <View
              key={`${item.name}-${index}-color`}
              className={`mr-2 h-5 w-5 rounded-full ${item.className}`}
            />
            <Text className="whitespace-normal">{item.name}</Text>
          </View>
        );
      })}
    </View>
  );
}
