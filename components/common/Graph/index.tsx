import SkeletonGraph from '@/components/business/ActionDetails/components/SkeletonGraph';
import { ComponentColors } from '@/constants/Colors';
import { HistoricalData, HistoricalDataValue } from '@/lib/types/actions';
import { calculateGraphYAxisConfig } from '@/utils/graph';
import { useEffect, useMemo, useState } from 'react';
import { View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

export interface GraphProps<T> {
  setHistoricalSelectedDataValue: (data: HistoricalDataValue | null) => void;
  historicalPrices: HistoricalData | undefined;
  setScrollable: (scrollable: boolean) => void;
  selectedPeriod: T;
  getPointerLabelComponent: (
    selectedPeriod: T
  ) => (items: { date: Date; value: number }[]) => React.ReactNode;
  isLoading?: boolean;
}

export default function Graph<T>({
  setHistoricalSelectedDataValue,
  historicalPrices,
  setScrollable,
  selectedPeriod,
  getPointerLabelComponent,
  isLoading = false
}: GraphProps<T>) {
  const [width, setWidth] = useState(0);
  const [spacing, setSpacing] = useState(0);
  const [chartHeight, setChartHeight] = useState<number>(200);

  useEffect(() => {
    if (historicalPrices?.values.length && width > 0) {
      setSpacing(width / historicalPrices.values.length);
    }
  }, [historicalPrices, width]);

  const yAxisConfig = useMemo(() => {
    if (!historicalPrices) return { yAxisOffset: 0, maxValue: 0 };
    return calculateGraphYAxisConfig(historicalPrices.minPrice, historicalPrices.maxPrice);
  }, [historicalPrices]);

  return (
    <View
      className="w-full"
      onLayout={event => {
        if (width !== event.nativeEvent.layout.width) {
          setWidth(event.nativeEvent.layout.width);
        }
      }}
    >
      {isLoading ? (
        <SkeletonGraph height={chartHeight} />
      ) : (
        <View
          onLayout={e => {
            const h = e.nativeEvent.layout.height;
            if (h && h !== chartHeight) setChartHeight(h);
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
            data={
              historicalPrices?.values.map(value => ({
                value: value.price,
                date: new Date(value.timestamp * 1000)
              })) || []
            }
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
            yAxisOffset={yAxisConfig.yAxisOffset}
            maxValue={yAxisConfig.maxValue}
            trimYAxisAtTop
          />
        </View>
      )}
    </View>
  );
}
