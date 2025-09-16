export const ComponentColors = {
  white: '#FAFAF5',
  black: '#000000',
  darkGrey: '#6b7280',
  red: '#ef4444',
  green: '#10b981',
  makoGrey: '#3E464F',
  menuItemActive: '#FAFAF5',
  menuItemInactive: '#FAFAF580',
  inputPlaceholder: '#3C3C4399',
  progressBar: '#4B4B4B',
  progressBarUnfilled: '#E5E5E5',
  backgroundGrey: '#F0F0F0',
  disabledButtonGrey: '#E5E5E5',
  enabledButtonGrey: '#343434',
  blueBayoux: '#4B5F6F',
  shark: '#25292D',
  primary50: '#EDEFF1',
  green500: '#65C17F',
  yellow500: '#F79009',
  secondary300: '#E2C978',
  secondary500: '#D4AF36'
} as const;

export type ComponentColor = keyof typeof ComponentColors;
