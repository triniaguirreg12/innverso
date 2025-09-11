import { View } from 'react-native';

import PieChartSection from './components/PieChartSection';
import PortfolioSummarySection from './components/PortfolioSummarySection';
import TokensInformationSection from './components/TokensInformationSection';
import { PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA } from './constants';

export default function PortfolioMain() {
  return (
    <View className="flex-1 bg-main-background pb-10">
      <PieChartSection data={PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA} />
      <PortfolioSummarySection data={PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA} />
      <TokensInformationSection />
    </View>
  );
}
