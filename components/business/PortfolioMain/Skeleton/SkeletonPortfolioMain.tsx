import SkeletonTable from '@/components/common/Table/components/SkeletonTable';
import { View } from 'react-native';

import SkeletonPieChart from './SkeletonPieChart';

export default function SkeletonPortfolioMain() {
  return (
    <View className="flex-1 pb-10">
      <SkeletonPieChart />
      <SkeletonTable rows={5} />
    </View>
  );
}
