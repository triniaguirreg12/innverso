import { ComponentColors } from '@/constants/Colors';
import { useEffect, useState } from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

import { MAX_VALUE_OFFSET_MULTIPLIER } from './constants';
import { HistoricalData, HistoricalDataValue } from './types';
import { pointerLabelComponent } from './utils';

export interface GraphProps<T> {
  setHistoricalSelectedDataValue: (data: HistoricalDataValue | null) => void;
  historicalPrices: HistoricalData | undefined;
  setScrollable: (scrollable: boolean) => void;
  selectedPeriod: T;
  getPointerLabelComponent: (
    selectedPeriod: T
  ) => (items: { date: Date; value: number }[]) => React.ReactNode;
}

export default function Graph<T>({
  setHistoricalSelectedDataValue,
  historicalPrices,
  setScrollable,
  selectedPeriod,
  getPointerLabelComponent
}: GraphProps<T>) {
  const [width, setWidth] = useState(0);
  const [spacing, setSpacing] = useState(0);

  useEffect(() => {
    if (historicalPrices?.values.length) {
      setSpacing(width / historicalPrices?.values.length);
    }
  }, [historicalPrices, width]);

  return (
    <View
      className="w-full"
      onLayout={event => {
        if (width !== event.nativeEvent.layout.width) {
          setWidth(event.nativeEvent.layout.width);
        }
      }}
    >
      <LineChart
        animateOnDataChange
        hideDataPoints
        hideAxesAndRules
        disableScroll
        initialSpacing={0}
        endSpacing={0}
        width={width}
        spacing={spacing}
        hideYAxisText
        maxValue={
          historicalPrices?.maxPrice ? historicalPrices.maxPrice * MAX_VALUE_OFFSET_MULTIPLIER : undefined
        }
        animationDuration={1000}
        onDataChangeAnimationDuration={300}
        hideRules
        areaChart
        color={ComponentColors.secondary['500']}
        startFillColor={ComponentColors.secondary['300']}
        endFillColor={ComponentColors.secondary['300']}
        startOpacity={0.2}
        endOpacity={0.01}
        data={historicalPrices?.values.map(value => ({
          value: value.price,
          date: new Date(value.timestamp * 1000)
        }))}
        pointerConfig={{
          pointerColor: ComponentColors.secondary['300'],
          pointerStripColor: ComponentColors.secondary['300'],
          activatePointersInstantlyOnTouch: true,
          pointerLabelWidth: 100,
          onTouchStart: () => {
            setScrollable(false);
          },
          onTouchEnd: () => {
            setScrollable(true);
          },
          pointerLabelComponent: getPointerLabelComponent(selectedPeriod),
          shiftPointerLabelY: 45,
          shiftPointerLabelX: -40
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
