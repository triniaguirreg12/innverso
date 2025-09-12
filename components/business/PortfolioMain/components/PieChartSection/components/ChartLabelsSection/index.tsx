import { PortfolioData } from '@/components/business/PortfolioMain/constants';
import cn from 'classnames';
import { Text, View } from 'react-native';

export interface ChartLabelsSectionProps {
  data: PortfolioData['data'];
}

export default function ChartLabelsSection({ data }: ChartLabelsSectionProps) {
  return (
    <View className="w-full flex-row flex-wrap items-center justify-center bg-menu-item-active py-4">
      {data.map((item, index) => {
        return (
          <View
            key={`${item.name}-${index}`}
            className={cn('w-1/2 flex-row items-center bg-menu-item-active px-4 py-2', {
              'justify-center': index === data.length - 1 && data.length % 2 !== 0
            })}
          >
            <View
              key={`${item.name}-${index}-color`}
              className={`mr-2 h-5 w-5 rounded-full ${item.className}`}
            />
            <Text className="whitespace-wrap max-w-[100px]">{item.name}</Text>
          </View>
        );
      })}
    </View>
  );
}
