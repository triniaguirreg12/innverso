import { useCallback, useEffect } from 'react';

import { balanceActions, useBalanceStore } from './balanceStore';
import type { Balance, PortfolioBalance } from './types';

export const useBalance = () => {
  const { balance, portfolioBalance } = useBalanceStore();

  const updateBalanceFromApi = useCallback((apiBalance: Balance) => {
    balanceActions.setBalance(apiBalance);
  }, []);

  const updatePortfolioFromApi = useCallback((apiPortfolio: PortfolioBalance) => {
    balanceActions.setPortfolioBalance(apiPortfolio);
  }, []);
  const adjustCurrentBalance = useCallback(
    (amount: number) => {
      const newAmount = balance.current + amount;
      balanceActions.updateCurrentBalance(Math.max(0, newAmount));
    },
    [balance.current]
  );

  const adjustStocksBalance = useCallback(
    (amount: number) => {
      const newAmount = balance.forStocks + amount;
      balanceActions.updateStocksBalance(Math.max(0, newAmount));
    },
    [balance.forStocks]
  );

  return {
    balance,
    portfolioBalance,
    setBalance: balanceActions.setBalance,
    setPortfolioBalance: balanceActions.setPortfolioBalance,
    updateCurrentBalance: balanceActions.updateCurrentBalance,
    updateStocksBalance: balanceActions.updateStocksBalance,
    clearBalances: balanceActions.clearBalances,
    subtractFromCurrentBalance: balanceActions.subtractFromCurrentBalance,
    subtractFromStocksBalance: balanceActions.subtractFromStocksBalance,
    addToCurrentBalance: balanceActions.addToCurrentBalance,
    addToPortfolioBalance: balanceActions.addToPortfolioBalance,
    updateBalanceFromApi,
    updatePortfolioFromApi,
    adjustCurrentBalance,
    adjustStocksBalance
  };
};
