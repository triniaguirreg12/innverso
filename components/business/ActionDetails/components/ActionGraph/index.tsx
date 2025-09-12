import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { Action } from '../../types';

export default function ActionGraph({ action, selectedPeriod }: { action: Action; selectedPeriod: string }) {
  const historicalPrices = action?.historicalPrices.find(price => price.type === selectedPeriod);
  return (
    <View className="w-full">
      <LineChart
        animateOnDataChange
        initialSpacing={0}
        hideDataPoints
        hideAxesAndRules
        hideYAxisText
        hideRules
        areaChart
        startFillColor="#000000"
        endFillColor="#000000"
        startOpacity={0.2}
        endOpacity={0.01}
        data={historicalPrices?.values.map(value => ({
          value: value.price,
          date: new Date(value.timestamp * 1000).toLocaleDateString()
        }))}
      />
    </View>
  );
}
