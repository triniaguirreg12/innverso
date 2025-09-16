import { Platform } from 'react-native';

export const ComponentColors = {
  white: '#FAFAF5',
  black: '#000000',
  darkGrey: '#6b7280',
  red: '#ef4444',
  green: '#10b981',
  makoGrey: '#3E464F',
  menuItemActive: '#FAFAF5',
  menuItemInactive: '#FAFAF580',
  inputPlaceholder: '#A0A0A0',
  inputIcon: '#7D7D7D',
  progressBar: '#4B4B4B',
  progressBarUnfilled: '#E5E5E5',
  backgroundGrey: '#F0F0F0',
  disabledButtonGrey: '#E5E5E5',
  enabledButtonGrey: '#343434',
  blueBayoux: '#4B5F6F',
  primary: {
    50: '#EDEFF1',
    300: '#86949F'
  },
  secondary: {
    50: '#FBF7EB',
    500: '#D4AF36'
  },
  yellow: {
    400: '#FDB022'
  }
} as const;

export type ComponentColor = keyof typeof ComponentColors;
export const translucentShadowColor = 'rgba(255,255,255,0.05)';

export const cardShadow = Platform.select({
  ios: {
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 4 }
  },
  android: { elevation: 8 }
});
