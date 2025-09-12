import { View } from 'react-native';

import { PortfolioData } from '../../constants';
import ChartLabelsSection from './components/ChartLabelsSection';
import CustomPieChart from './components/CustomPieChart';

export interface PieChartSectionProps {
  data: PortfolioData['data'];
  percentageYielded: number;
}

export default function PieChartSection({ data, percentageYielded }: PieChartSectionProps) {
  return (
    <View className="mb-6 flex-1 items-center justify-center rounded-xl bg-menu-item-active px-5 py-4">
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
