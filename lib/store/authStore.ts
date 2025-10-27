import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AuthState, AuthTokens } from './types';

const initialTokens: AuthTokens = {
  accessToken: null
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      tokens: initialTokens,
      isAuthenticated: false,

      setTokens: (tokens: AuthTokens) =>
        set({
          tokens,
          isAuthenticated: !!tokens.accessToken
        }),

      setAccessToken: (accessToken: string) =>
        set(state => ({
          tokens: {
            ...state.tokens,
            accessToken
          },
          isAuthenticated: true
        })),

      clearTokens: () =>
        set({
          tokens: initialTokens,
          isAuthenticated: false
        }),

      getAccessToken: () => get().tokens.accessToken
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);

export const useIsAuthenticated = () => useAuthStore(state => state.isAuthenticated);
export const useAccessToken = () => useAuthStore(state => state.tokens.accessToken);

export const authActions = {
  setTokens: (tokens: AuthTokens) => useAuthStore.getState().setTokens(tokens),
  setAccessToken: (accessToken: string) => useAuthStore.getState().setAccessToken(accessToken),
  clearTokens: () => useAuthStore.getState().clearTokens(),
  getAccessToken: () => useAuthStore.getState().getAccessToken(),
  isAuthenticated: () => useAuthStore.getState().isAuthenticated
};
