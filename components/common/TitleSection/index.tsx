import ProfitTag from '@/components/common/ProfitTag';
import SkeletonProfitTag from '@/components/common/SkeletonProfitTag';
import { formatUsdValue } from '@/utils/format';
import { Text, View } from 'react-native';

export interface TitleSectionProps {
  name: string;
  symbol: string;
  lastPrice: number;
  historicalSelectedDataValue: { price: number } | null;
  percentage: number;
  Icon: React.FC<any>;
  isLoading: boolean;
}

export default function TitleSection({
  name,
  symbol,
  lastPrice,
  historicalSelectedDataValue,
  percentage,
  Icon,
  isLoading
}: TitleSectionProps) {
  return (
    <View className="mb-4 flex-col items-start justify-between">
      <View className="mb-2 flex-row items-center justify-center">
        <Icon height={24} width={24} />
        <Text className="ml-2 text-2xl font-medium text-white">
          {name} - {symbol}
        </Text>
      </View>

      <View className="flex-row items-center justify-start">
        <Text className="mr-2 text-xl font-medium text-white">
          {historicalSelectedDataValue !== null
            ? formatUsdValue(historicalSelectedDataValue.price)
            : formatUsdValue(lastPrice)}
        </Text>
        {isLoading ? (
          <SkeletonProfitTag className="ml-2" rounded />
        ) : (
          <ProfitTag profit={percentage} className="ml-2 px-2 py-1" rounded />
        )}
      </View>
    </View>
  );
}
