import { PortfolioData } from '@/lib/types/market';
import { View } from 'react-native';

import ChartLabelsSection from './components/ChartLabelsSection';
import CustomPieChart from './components/CustomPieChart';

export interface PieChartSectionProps {
  data: PortfolioData['data'];
  percentageYielded: number;
}

export default function PieChartSection({ data, percentageYielded }: PieChartSectionProps) {
  return (
    <View className="mb-6 w-full flex-col items-center justify-center rounded-xl bg-primary-500/20 px-5 py-4">
      <CustomPieChart
        data={data.map(item => ({
          value: item.totalInvested
        }))}
        usdValue={data.reduce((acc, item) => acc + item.totalInvested, 0)}
        percentageValue={percentageYielded}
      />
      <ChartLabelsSection data={data} />
    </View>
  );
}
