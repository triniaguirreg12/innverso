import { ComponentColors } from '@/constants/Colors';
import { TextStyle } from 'react-native';

export const X_AXIS_LABEL_STYLE: TextStyle = {
  color: '#9CA3AF',
  fontSize: 10
};

export const Y_AXIS_THRESHOLDS = {
  intraday: 0.005,
  default: 0.03
} as const;

const SHARED_AREA_CONFIG = {
  areaChart: true,
  color: ComponentColors.secondary['500'],
  startFillColor: ComponentColors.secondary['300'],
  endFillColor: ComponentColors.secondary['300'],
  startOpacity: 0.2,
  endOpacity: 0.01
};

export const INTRADAY_CHART_CONFIG = {
  hideAxesAndRules: false,
  xAxisColor: 'transparent',
  yAxisColor: 'transparent',
  xAxisLabelsHeight: 20,
  animateOnDataChange: false,
  hideDataPoints: false,
  strokeDashArray: [5, 5],
  dataPointsColor: ComponentColors.secondary['500'],
  dataPointsWidth: 8,
  dataPointsHeight: 8,
  dataPointsRadius: 4,
  ...SHARED_AREA_CONFIG
};

export const DEFAULT_CHART_CONFIG = {
  hideAxesAndRules: true,
  animateOnDataChange: true,
  animationDuration: 1000,
  onDataChangeAnimationDuration: 300,
  hideDataPoints: true,
  ...SHARED_AREA_CONFIG
};

export const POINTER_CONFIG_BASE = {
  pointerColor: ComponentColors.secondary['300'],
  pointerStripColor: ComponentColors.secondary['300'],
  activatePointersInstantlyOnTouch: true,
  pointerLabelWidth: 100,
  shiftPointerLabelY: 45,
  shiftPointerLabelX: -40
};
