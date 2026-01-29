import { PortfolioSnapshot, PortfolioTimePeriodType } from '@/lib/types/portfolio';
import { formatDayMonthYear, formatHourMinute } from '@/utils/format';
import { calculateGraphYAxisConfig } from '@/utils/graph';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import {
  DEFAULT_CHART_CONFIG,
  INTRADAY_CHART_CONFIG,
  POINTER_CONFIG_BASE,
  X_AXIS_LABEL_STYLE,
  Y_AXIS_THRESHOLDS
} from './config';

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

  const sortedHistory = useMemo(() => {
    if (history.length < 2) return history;
    const firstDate = new Date(history[0].date).getTime();
    const lastDate = new Date(history[history.length - 1].date).getTime();
    const isAscending = firstDate < lastDate;
    return isAscending ? history : [...history].reverse();
  }, [history]);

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
          labelTextStyle: X_AXIS_LABEL_STYLE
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
    const threshold = isIntraday ? Y_AXIS_THRESHOLDS.intraday : Y_AXIS_THRESHOLDS.default;
    return calculateGraphYAxisConfig(minPrice, maxPrice, threshold);
  }, [sortedHistory, isIntraday]);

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
    const baseProps = {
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

    const periodConfig = isIntraday ? INTRADAY_CHART_CONFIG : DEFAULT_CHART_CONFIG;

    return { ...baseProps, ...periodConfig };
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
          ...POINTER_CONFIG_BASE,
          onTouchStart: () => {
            setScrollable(false);
          },
          onTouchEnd: () => {
            setScrollable(true);
            onPointSelected(null);
          },
          pointerLabelComponent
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
