import { ComponentColors } from '@/constants/Colors';
import { HistoricalData } from '@/lib/types/actions';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { MAX_VALUE_OFFSET_MULTIPLIER } from './constants';

export default function TableActionGraph({ historicalPrices }: { historicalPrices: HistoricalData }) {
  const [width, setWidth] = useState(0);
  const [spacing, setSpacing] = useState(0);

  useEffect(() => {
    if (historicalPrices?.values.length) {
      setSpacing(width / historicalPrices?.values.length);
    }
  }, [historicalPrices, width]);

  return (
    <View
      className="mt-5 w-full flex-1 items-center justify-center"
      onLayout={event => {
        if (width !== event.nativeEvent.layout.width) {
          setWidth(event.nativeEvent.layout.width);
        }
      }}
    >
      <LineChart
        hideDataPoints
        hideAxesAndRules
        disableScroll
        initialSpacing={0}
        endSpacing={0}
        width={width}
        height={width / 4}
        spacing={spacing}
        hideYAxisText
        maxValue={
          historicalPrices?.maxPrice ? historicalPrices.maxPrice * MAX_VALUE_OFFSET_MULTIPLIER : undefined
        }
        hideRules
        color={
          historicalPrices?.closePrice > historicalPrices?.openPrice
            ? ComponentColors.green[500]
            : ComponentColors.red
        }
        startOpacity={0.2}
        endOpacity={0.01}
        data={historicalPrices?.values.map(value => ({
          value: value.price,
          date: new Date(value.timestamp * 1000)
        }))}
      />
    </View>
  );
}
