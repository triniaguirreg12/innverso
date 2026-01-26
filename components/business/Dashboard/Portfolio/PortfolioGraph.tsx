import { ComponentColors } from '@/constants/Colors';
import { PortfolioSnapshot, PortfolioTimePeriodType } from '@/lib/types/portfolio';
import { formatDayMonthYear, formatHourMinute } from '@/utils/format';
import { calculateGraphYAxisConfig } from '@/utils/graph';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';

export interface PortfolioGraphProps {
  history: PortfolioSnapshot[];
  onPointSelected: (snapshot: PortfolioSnapshot | null) => void;
  setScrollable: (scrollable: boolean) => void;
  selectedPeriod: PortfolioTimePeriodType;
}

export default function PortfolioGraph({
  history,
  onPointSelected,
  setScrollable,
  selectedPeriod
}: PortfolioGraphProps) {
  const [width, setWidth] = useState(0);
  const [spacing, setSpacing] = useState(0);

  const isIntraday = selectedPeriod === PortfolioTimePeriodType.INTRADAY;

  const sortedHistory = useMemo(() => [...history].reverse(), [history]);

  const xAxisLabelInterval = useMemo(() => {
    const length = sortedHistory.length;
    if (length <= 4) return 1;
    if (length <= 8) return 2;
    if (length <= 12) return 3;
    return Math.ceil(length / 4);
  }, [sortedHistory.length]);

  const chartData = useMemo(
    () =>
      sortedHistory.map((snapshot, index) => {
        const date = new Date(snapshot.date);
        const showLabel = isIntraday && index % xAxisLabelInterval === 0;
        return {
          value: snapshot.totalPortfolioValue,
          date,
          label: showLabel ? formatHourMinute(date) : '',
          labelTextStyle: { color: '#9CA3AF', fontSize: 10 }
        };
      }),
    [sortedHistory, isIntraday, xAxisLabelInterval]
  );

  useEffect(() => {
    if (sortedHistory.length > 1 && width > 0) {
      const effectiveWidth = width * 0.95;
      setSpacing(effectiveWidth / (sortedHistory.length - 1));
    }
  }, [sortedHistory, width]);

  const yAxisConfig = useMemo(() => {
    if (!sortedHistory.length) return { yAxisOffset: 0, maxValue: 0 };
    const values = sortedHistory.map(s => s.totalPortfolioValue);
    const minPrice = Math.min(...values);
    const maxPrice = Math.max(...values);
    return calculateGraphYAxisConfig(minPrice, maxPrice);
  }, [sortedHistory]);

  const pointerLabelComponent = useCallback(
    (items: { date: Date; value: number }[]) => {
      const dateFormatted = isIntraday
        ? formatHourMinute(items[0].date)
        : formatDayMonthYear(items[0].date);
      return (
        <View className="w-full justify-center rounded-md border border-secondary-500 bg-tertiary-500 p-2">
          <Text className="text-center text-white">{dateFormatted}</Text>
        </View>
      );
    },
    [isIntraday]
  );

  const chartProps = useMemo(() => {
    const baseProps: any = {
      disableScroll: true,
      initialSpacing: 0,
      endSpacing: 0,
      width,
      spacing,
      hideYAxisText: true,
      hideRules: true,
      data: chartData,
      yAxisOffset: yAxisConfig.yAxisOffset,
      maxValue: yAxisConfig.maxValue,
      trimYAxisAtTop: true
    };

    if (isIntraday) {
      baseProps.hideAxesAndRules = false;
      baseProps.xAxisColor = 'transparent';
      baseProps.yAxisColor = 'transparent';
      baseProps.xAxisLabelsHeight = 20;
      baseProps.animateOnDataChange = false;
      baseProps.hideDataPoints = false;
      baseProps.areaChart = true;
      baseProps.color = ComponentColors.secondary['500'];
      baseProps.dataPointsColor = ComponentColors.secondary['500'];
      baseProps.dataPointsWidth = 8;
      baseProps.dataPointsHeight = 8;
      baseProps.dataPointsRadius = 4;
      baseProps.startFillColor = ComponentColors.secondary['300'];
      baseProps.endFillColor = ComponentColors.secondary['300'];
      baseProps.startOpacity = 0.2;
      baseProps.endOpacity = 0.01;
    } else {
      baseProps.hideAxesAndRules = true;
      baseProps.animateOnDataChange = true;
      baseProps.animationDuration = 1000;
      baseProps.onDataChangeAnimationDuration = 300;
      baseProps.hideDataPoints = true;
      baseProps.areaChart = true;
      baseProps.color = ComponentColors.secondary['500'];
      baseProps.startFillColor = ComponentColors.secondary['300'];
      baseProps.endFillColor = ComponentColors.secondary['300'];
      baseProps.startOpacity = 0.2;
      baseProps.endOpacity = 0.01;
    }

    return baseProps;
  }, [width, spacing, chartData, yAxisConfig, isIntraday]);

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
        {...chartProps}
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
          pointerLabelComponent,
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
