import { Text, View } from 'react-native';

import { PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA } from '../../constants';
import ChartLabelsSection from './components/ChartLabelsSection';
import CustomPieChart from './components/CustomPieChart';

export interface PieChartSectionProps {
  data: typeof PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA;
}

export default function PieChartSection({ data }: PieChartSectionProps) {
  return (
    <View className="mb-6 flex-1 items-center justify-center rounded-xl bg-menu-item-active px-5 py-4">
      <CustomPieChart
        data={data.map(item => ({
          value: item.totalInvested
        }))}
        usdValue={data.reduce((acc, item) => acc + item.totalInvested, 0)}
        percentageValue={70}
      />
      <ChartLabelsSection data={data} />
    </View>
  );
}
