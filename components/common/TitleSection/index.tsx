import ProfitTag from '@/components/common/ProfitTag';
import SkeletonProfitTag from '@/components/common/SkeletonProfitTag';
import { dSizeX1_25, dSizeX2_25 } from '@/constants/dimensions';
import { formatUsdValue } from '@/utils/format';
import { Image } from 'expo-image';
import { Text, View } from 'react-native';

export interface TitleSectionProps {
  name: string;
  symbol: string;
  lastPrice: number;
  historicalSelectedDataValue: { price: number } | null;
  percentage: number;
  isAction?: boolean;
  isLoading?: boolean;
}

export default function TitleSection({
  name,
  symbol,
  lastPrice,
  historicalSelectedDataValue,
  percentage,
  isAction = false,
  isLoading = false
}: TitleSectionProps) {
  const logoUrl = isAction
    ? `${process.env.EXPO_PUBLIC_LOGOS_API_URL}/symbol/${symbol}`
    : `${process.env.EXPO_PUBLIC_LOGOS_API_URL}/crypto/${symbol}`;

  return (
    <View className="mb-4 w-full flex-col items-start justify-between">
      <View className="mb-4 w-full flex-row items-center">
        <Image source={logoUrl} style={{ width: dSizeX2_25, height: dSizeX2_25, borderRadius: dSizeX1_25 }} />
        <Text className="ml-4 flex-1 text-2xl font-medium text-white" numberOfLines={2}>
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
