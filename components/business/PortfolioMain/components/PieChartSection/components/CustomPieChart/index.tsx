import DownArrow from '@/assets/svg/down-arrow.svg';
import UpArrow from '@/assets/svg/up-arrow.svg';
import { dSize } from '@/constants/dimensions';
import { Text, View } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';

import { PIE_CHART_COLORS } from '../../../../constants';
import { formatUsdValue } from '../../../../utils';

export interface CustomPieChartProps {
  data: {
    value: number;
  }[];
  usdValue: number;
  percentageValue: number;
}

export default function CustomPieChart({ data, usdValue, percentageValue }: CustomPieChartProps) {
  return (
    <PieChart
      donut
      innerRadius={90}
      data={data.map((item, index) => ({
        value: item.value,
        color: PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]
      }))}
      strokeWidth={10}
      strokeColor="#ffffff"
      centerLabelComponent={() => {
        return (
          <View className="flex-1 items-center justify-center">
            <Text className="mb-2 text-xl font-bold">{`${formatUsdValue(usdValue)} USD`}</Text>
            <View className="flex-row items-center justify-center">
              <View className="mb-2 mr-2">
                {percentageValue > 0 ? (
                  <UpArrow height={dSize} width={dSize} />
                ) : (
                  <DownArrow height={dSize} width={dSize} />
                )}
              </View>
              <Text className="mb-2 text-lg">{`${Math.abs(percentageValue)}%`}</Text>
            </View>
          </View>
        );
      }}
    />
  );
}
