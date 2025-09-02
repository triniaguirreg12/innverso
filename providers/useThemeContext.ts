import { useContext } from "react";
import { ThemeContext } from "./theme-provider";

export function useThemeContext() {
  const ctx = useContext(ThemeContext);
  return ctx;
}
