import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { HistoricalData, HistoricalDataValue } from '../../types';

export default function ActionGraph({
  setHistoricalSelectedDataValue,
  historicalPrices,
  setScrollable
}: {
  setHistoricalSelectedDataValue: (data: HistoricalDataValue | null) => void;
  historicalPrices: HistoricalData | undefined;
  setScrollable: (scrollable: boolean) => void;
}) {
  const [width, setWidth] = useState(0);
  const [spacing, setSpacing] = useState(0);

  useEffect(() => {
    if (historicalPrices?.values.length) {
      setSpacing(width / historicalPrices?.values.length);
    }
  }, [width, historicalPrices]);

  return (
    <View className="w-full" onLayout={event => setWidth(event.nativeEvent.layout.width)}>
      <LineChart
        animateOnDataChange
        hideDataPoints
        hideAxesAndRules
        initialSpacing={0}
        spacing={spacing}
        disableScroll
        hideYAxisText
        animationDuration={1000}
        onDataChangeAnimationDuration={300}
        hideRules
        areaChart
        startFillColor="#000000"
        endFillColor="#000000"
        startOpacity={0.2}
        endOpacity={0.01}
        data={historicalPrices?.values.map((value, index) => ({
          value: value.price,
          date: new Date(value.timestamp * 1000).toLocaleDateString()
        }))}
        pointerConfig={{
          pointerColor: '#000000',
          activatePointersInstantlyOnTouch: true,
          onTouchStart: () => {
            setScrollable(false);
          },
          onTouchEnd: () => {
            setScrollable(true);
          }
        }}
        getPointerProps={(value: { pointerIndex: number; pointerX: number; pointerY: number }) => {
          if (value.pointerX === 0) {
            setHistoricalSelectedDataValue(null);
            return;
          }

          setHistoricalSelectedDataValue(historicalPrices?.values[value.pointerIndex] || null);
        }}
      />
    </View>
  );
}
