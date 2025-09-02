import { ThemeContext } from "@/providers/theme-provider";
import { useContext } from "react";

export function useColorScheme(): "light" | "dark" {
  const ctx = useContext(ThemeContext);
  return ctx?.colorScheme ?? "light";
}
