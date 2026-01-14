import { ComponentColors } from '@/constants/Colors';
import { PortfolioSnapshot } from '@/lib/types/portfolio';
import { calculateGraphYAxisConfig } from '@/utils/graph';
import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

export interface PortfolioGraphProps {
  history: PortfolioSnapshot[];
  onPointSelected: (snapshot: PortfolioSnapshot | null) => void;
  setScrollable: (scrollable: boolean) => void;
}

export default function PortfolioGraph({ history, onPointSelected, setScrollable }: PortfolioGraphProps) {
  const [width, setWidth] = useState(0);
  const [spacing, setSpacing] = useState(0);

  const sortedHistory = useMemo(() => [...history].reverse(), [history]);

  const chartData = useMemo(
    () =>
      sortedHistory.map(snapshot => ({
        value: snapshot.totalPortfolioValue,
        date: new Date(snapshot.date)
      })),
    [sortedHistory]
  );

  useEffect(() => {
    if (sortedHistory.length && width > 0) {
      setSpacing(width / sortedHistory.length);
    }
  }, [sortedHistory, width]);

  const yAxisConfig = useMemo(() => {
    if (!sortedHistory.length) return { yAxisOffset: 0, maxValue: 0 };
    const values = sortedHistory.map(s => s.totalPortfolioValue);
    const minPrice = Math.min(...values);
    const maxPrice = Math.max(...values);
    return calculateGraphYAxisConfig(minPrice, maxPrice);
  }, [sortedHistory]);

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
        animationDuration={1000}
        onDataChangeAnimationDuration={300}
        hideRules
        areaChart
        color={ComponentColors.secondary['500']}
        startFillColor={ComponentColors.secondary['300']}
        endFillColor={ComponentColors.secondary['300']}
        startOpacity={0.2}
        endOpacity={0.01}
        data={chartData}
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
            onPointSelected(null);
          },
          shiftPointerLabelY: 45,
          shiftPointerLabelX: -40
        }}
        getPointerProps={(value: { pointerIndex: number; pointerX: number; pointerY: number }) => {
          if (value.pointerX === 0) {
            onPointSelected(null);
            return;
          }
          onPointSelected(sortedHistory[value.pointerIndex] || null);
        }}
        yAxisOffset={yAxisConfig.yAxisOffset}
        maxValue={yAxisConfig.maxValue}
        trimYAxisAtTop
      />
    </View>
  );
}
