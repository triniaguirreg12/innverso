import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { AuthState, AuthTokens, OperationAddress } from './types';

const initialTokens: AuthTokens = {
  accessToken: null,
  requestId: null,
  countryCode: null
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      tokens: initialTokens,
      isAuthenticated: false,
      operationAddress: null,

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
      setOtpToken: (accessToken: string) =>
        set(state => ({
          tokens: {
            ...state.tokens,
            accessToken
          },
          isAuthenticated: false
        })),
      setRequestId: (requestId: string) =>
        set(state => ({
          tokens: {
            ...state.tokens,
            requestId
          }
        })),
      setCountryCode: (countryCode: string) =>
        set(state => ({
          tokens: {
            ...state.tokens,
            countryCode
          }
        })),
      setOperationAddress: (address) =>
        set({
          operationAddress: address
        }),
      clearTokens: () =>
        set({
          tokens: initialTokens,
          isAuthenticated: false,
          operationAddress: null
        }),

      getAccessToken: () => get().tokens.accessToken,
      getRequestId: () => get().tokens.requestId,
      getCountryCode: () => get().tokens.countryCode,
      getOperationAddress: () => get().operationAddress
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
        operationAddress: state.operationAddress
      })
    }
  )
);

export const useIsAuthenticated = () => useAuthStore(state => state.isAuthenticated);
export const useAccessToken = () => useAuthStore(state => state.tokens.accessToken);
export const useCountryCode = () => useAuthStore(state => state.tokens.countryCode);

export const authActions = {
  setTokens: (tokens: AuthTokens) => useAuthStore.getState().setTokens(tokens),
  setAccessToken: (accessToken: string) => useAuthStore.getState().setAccessToken(accessToken),
  setOtpToken: (accessToken: string) => useAuthStore.getState().setOtpToken(accessToken),
  setRequestId: (requestId: string) => useAuthStore.getState().setRequestId(requestId),
  clearTokens: () => useAuthStore.getState().clearTokens(),
  getAccessToken: () => useAuthStore.getState().getAccessToken(),
  getRequestId: () => useAuthStore.getState().getRequestId(),
  isAuthenticated: () => useAuthStore.getState().isAuthenticated,
  setCountryCode: (countryCode: string) => useAuthStore.getState().setCountryCode(countryCode),
  getCountryCode: () => useAuthStore.getState().getCountryCode(),
  setOperationAddress: (address: OperationAddress) => useAuthStore.getState().setOperationAddress(address),
  getOperationAddress: () => useAuthStore.getState().getOperationAddress()
};
