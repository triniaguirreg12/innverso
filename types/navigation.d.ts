import type { SvgProps } from 'react-native-svg';
import type * as React from 'react';

declare module '@react-navigation/bottom-tabs' {
  export interface BottomTabNavigationOptions {
    tabBarIcon?:
      | ((props: { focused: boolean; color: string; size: number }) => React.ReactNode)
      | React.ComponentType<SvgProps>;
  }
}
