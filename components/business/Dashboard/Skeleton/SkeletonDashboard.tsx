import { View } from 'react-native';

import SkeletonBalance from './SkeletonBalance';
import SkeletonHomeHeader from './SkeletonHomeHeader';
import SkeletonPortfolioSummary from './SkeletonPortfolioSummary';
import SkeletonTransactions from './SkeletonTransactions';

export default function SkeletonDashboard() {
  return (
    <View className="gap-y-6">
      <SkeletonHomeHeader />
      <SkeletonPortfolioSummary />
      <SkeletonBalance />
      <SkeletonTransactions />
    </View>
  );
}
