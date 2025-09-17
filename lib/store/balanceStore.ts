import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import type { Balance, BalanceState, PortfolioBalance } from './types';

const initialBalance: Balance = {
  current: 0,
  forStocks: 0
};

const initialPortfolioBalance: PortfolioBalance = {
  total: 0,
  profit: 0,
  profitPercentage: 0
};

export const useBalanceStore = create<BalanceState>()(
  persist(
    (set, get) => ({
      balance: initialBalance,
      portfolioBalance: initialPortfolioBalance,

      setBalance: (balance: Balance) => set({ balance }),
      setPortfolioBalance: (portfolioBalance: PortfolioBalance) => set({ portfolioBalance }),

      updateCurrentBalance: (amount: number) =>
        set(state => ({
          balance: {
            ...state.balance,
            current: amount
          }
        })),

      subtractFromCurrentBalance: (amount: number) =>
        set(state => ({
          balance: {
            ...state.balance,
            current: state.balance.current - amount
          }
        })),
      subtractFromStocksBalance: (amount: number) =>
        set(state => ({
          balance: {
            ...state.balance,
            forStocks: state.balance.forStocks - amount
          }
        })),
      addToCurrentBalance: (amount: number) =>
        set(state => ({
          balance: {
            ...state.balance,
            current: state.balance.current + amount
          }
        })),

      addToPortfolioBalance: (amount: number) =>
        set(state => ({
          portfolioBalance: {
            ...state.portfolioBalance,
            total: state.portfolioBalance.total + amount
          }
        })),

      updateStocksBalance: (amount: number) =>
        set(state => ({
          balance: {
            ...state.balance,
            forStocks: amount
          }
        })),

      clearBalances: () =>
        set({
          balance: initialBalance,
          portfolioBalance: initialPortfolioBalance
        })
    }),
    {
      name: 'balance-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        balance: state.balance,
        portfolioBalance: state.portfolioBalance
      })
    }
  )
);

export const useCurrentBalance = () => useBalanceStore(state => state.balance.current);
export const useStocksBalance = () => useBalanceStore(state => state.balance.forStocks);
export const usePortfolioTotal = () => useBalanceStore(state => state.portfolioBalance.total);
export const usePortfolioProfit = () => useBalanceStore(state => state.portfolioBalance.profit);
export const usePortfolioProfitPercentage = () =>
  useBalanceStore(state => state.portfolioBalance.profitPercentage);

export const balanceActions = {
  setBalance: (balance: Balance) => useBalanceStore.getState().setBalance(balance),
  setPortfolioBalance: (portfolioBalance: PortfolioBalance) =>
    useBalanceStore.getState().setPortfolioBalance(portfolioBalance),
  updateCurrentBalance: (amount: number) => useBalanceStore.getState().updateCurrentBalance(amount),
  updateStocksBalance: (amount: number) => useBalanceStore.getState().updateStocksBalance(amount),
  subtractFromCurrentBalance: (amount: number) =>
    useBalanceStore.getState().subtractFromCurrentBalance(amount),
  subtractFromStocksBalance: (amount: number) => useBalanceStore.getState().subtractFromStocksBalance(amount),
  addToCurrentBalance: (amount: number) => useBalanceStore.getState().addToCurrentBalance(amount),
  addToPortfolioBalance: (amount: number) => useBalanceStore.getState().addToPortfolioBalance(amount),
  clearBalances: () => useBalanceStore.getState().clearBalances()
};
