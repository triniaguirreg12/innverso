import AsyncStorage from '@react-native-async-storage/async-storage';
import i18n from '@/lib/i18n';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type SupportedLocale = 'es' | 'en';

export interface SettingsState {
  locale: SupportedLocale;
  setLocale: (locale: SupportedLocale) => void;
  getLocale: () => SupportedLocale;
}

const initialSettings = {
  locale: 'es' as SupportedLocale
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set, get) => ({
      locale: initialSettings.locale,

      setLocale: (locale: SupportedLocale) => {
        i18n.changeLanguage(locale);
        set({ locale });
      },

      getLocale: () => get().locale
    }),
    {
      name: 'settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        locale: state.locale
      }),
      onRehydrateStorage: () => state => {
        if (state?.locale) {
          i18n.changeLanguage(state.locale);
        }
      }
    }
  )
);

export const useLocale = () => useSettingsStore(state => state.locale);

export const settingsActions = {
  setLocale: (locale: SupportedLocale) => useSettingsStore.getState().setLocale(locale),
  getLocale: () => useSettingsStore.getState().getLocale()
};

