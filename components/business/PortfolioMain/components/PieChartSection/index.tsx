import { PortfolioData } from '@/lib/types/market';
import { View } from 'react-native';

import ChartLabelsSection from './components/ChartLabelsSection';
import CustomPieChart from './components/CustomPieChart';
import { mapPortfolioToChartData, mapPortfolioToTotalValue } from './mappers/charts';

export interface PieChartSectionProps {
  data: PortfolioData['data'];
  percentageYielded: number;
}

export default function PieChartSection({ data, percentageYielded }: PieChartSectionProps) {  
  const chartData = mapPortfolioToChartData(data);
  const totalValue = mapPortfolioToTotalValue(data);
  
  return (
    <View className="mb-6 w-full flex-col items-center justify-center rounded-xl bg-primary-500/20 px-5 py-4">
      <CustomPieChart
        data={chartData}
        usdValue={totalValue}
        percentageValue={percentageYielded || 0}
      />
      <ChartLabelsSection data={data || []} />
    </View>
  );
}
