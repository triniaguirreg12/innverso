import { Text, View } from 'react-native';

import { PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA } from '../../constants';

export interface PortfolioSummarySectionProps {
  data: typeof PORTFOLIO_REAL_ESTATE_MOCKED_PIE_CHART_DATA;
}

export default function PortfolioSummarySection({ data }: PortfolioSummarySectionProps) {
  return (
    <View>
      <Text>PortfolioSummarySection</Text>
    </View>
  );
}
