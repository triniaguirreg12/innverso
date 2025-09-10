export const ComponentColors = {
  white: '#ffffff',
  black: '#000000',
  darkGrey: '#6b7280',
  red: '#ef4444',
  makoGrey: '#3E464F',
  menuItemActive: '#FFFFFF',
  menuItemInactive: '#FFFFFF80',
  inputPlaceholder: '#3C3C4399'
} as const;

export type ComponentColor = keyof typeof ComponentColors;
