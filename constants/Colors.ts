import { Platform } from 'react-native';

export const ComponentColors = {
  white: '#FAFAF5',
  whiteWithOpacity: '#FAFAF580',
  black: '#000000',
  darkGrey: '#6b7280',
  red: '#ef4444',
  makoGrey: '#3E464F',
  inputPlaceholder: '#A0A0A0',
  inputIcon: '#7D7D7D',
  progressBar: '#4B4B4B',
  progressBarUnfilled: '#E5E5E5',
  backgroundGrey: '#F0F0F0',
  disabledButtonGrey: '#34343452',
  enabledButtonGrey: '#343434',
  blueBayoux: '#4B5F6F',
  shark: '#25292D',
  codGray: '#1C1C1C',
  grayPhoneBackground: '#4A4A4A05',
  grayPhoneBorder: '#4A4A4A',
  transparent: 'transparent',
  primary: {
    50: '#EDEFF1',
    100: '#C7CDD2',
    200: '#ACB5BD',
    300: '#86949F',
    400: '#6F7F8C',
    500: '#4B5F6F',
    600: '#445665',
    700: '#35434F',
    800: '#35434F',
    900: '#20282F'
  },
  green: {
    50: '#F0F9F2',
    500: '#65C17F',
    800: '#386A46'
  },
  yellow: {
    25: '#FFFCF5',
    50: '#FFFAEB',
    100: '#FEF0C7',
    200: '#FEDF89',
    300: '#FEC84B',
    400: '#FDB022',
    500: '#F79009',
    600: '#DC6803',
    700: '#B54708',
    800: '#93370D',
    900: '#7A2E0E',
    950: '#432A01'
  },
  secondary: {
    50: '#FBF7EB',
    100: '#F2E6C1',
    200: '#EBDAA3',
    300: '#E2C978',
    400: '#DDBF5E',
    500: '#D4AF36',
    600: '#C19F31',
    700: '#977C26',
    800: '#75601E',
    900: '#594A17'
  },
  tertiary: {
    50: '#E8E8E8',
    100: '#B8B8B8',
    200: '#969696',
    300: '#666666',
    400: '#484848',
    500: '#1A1A1A',
    600: '#181818',
    700: '#121212',
    800: '#0E0E0E',
    900: '#0E0E0E'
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

export const ConfettiColors = ['#FFFAEB', '#FEF0C7', '#FEDF89', '#FEC84B', '#EDEFF1'];
