import React, { createContext, useCallback, useMemo, useState } from 'react';

export interface ThemeContextValue {
  colorScheme: 'light' | 'dark';
  setScheme: (scheme: 'light' | 'dark') => void;
  toggleScheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProviderCustom({ children }: ThemeProviderProps) {
  const [colorScheme, setColorScheme] = useState<'light' | 'dark'>('light');

  const setScheme = useCallback((scheme: 'light' | 'dark') => {
    setColorScheme(scheme);
  }, []);

  const toggleScheme = useCallback(() => {
    setColorScheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = useMemo(
    () => ({ colorScheme, setScheme, toggleScheme }),
    [colorScheme, setScheme, toggleScheme]
  );

  // No external sync needed; React Navigation consumes our scheme

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}