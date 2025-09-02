const tintColorLight = "#111827";
const tintColorDark = "#d4ad42";

export interface ThemePalette {
  text: string;
  background: string;
  tint: string;
  tabIconDefault: string;
  tabIconSelected: string;
  card: string;
  border: string;
  muted: string;
  primary: string;
  primaryTextOn: string;
  subtle: string;
  success: string;
  danger: string;
}

export interface ThemeColors {
  light: ThemePalette;
  dark: ThemePalette;
}

const Colors: ThemeColors = {
  light: {
    text: "#111827",
    background: "#f4f5f7",
    tint: tintColorLight,
    tabIconDefault: "#9ca3af",
    tabIconSelected: tintColorLight,
    card: "#ffffff",
    border: "#e5e7eb",
    muted: "#6b7280",
    primary: "#1f2937",
    primaryTextOn: "#ffffff",
    subtle: "#f3f4f6",
    success: "#10b981",
    danger: "#ef4444",
  },
  dark: {
    text: "#f9fafb",
    background: "#0b0b0c",
    tint: tintColorDark,
    tabIconDefault: "#9ca3af",
    tabIconSelected: tintColorDark,
    card: "#181a1e",
    border: "#2a2d33",
    muted: "#9ca3af",
    primary: "#d4ad42",
    primaryTextOn: "#0b0b0c",
    subtle: "#0f1115",
    success: "#22c55e",
    danger: "#ef4444",
  },
};
export default Colors;
