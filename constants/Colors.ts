export const ComponentColors = {
  white: '#FAFAF5',
  whiteWithOpacity: '#FAFAF580',
  black: '#000000',
  darkGrey: '#6b7280',
  red: '#ef4444',
  green: '#10b981',
  makoGrey: '#3E464F',
  inputPlaceholder: '#A0A0A0',
  inputIcon: '#7D7D7D',
  progressBar: '#4B4B4B',
  progressBarUnfilled: '#E5E5E5',
  backgroundGrey: '#F0F0F0',
  disabledButtonGrey: '#E5E5E5',
  enabledButtonGrey: '#343434',
  blueBayoux: '#4B5F6F',
  primary50: '#EDEFF1'
} as const;

export type ComponentColor = keyof typeof ComponentColors;
