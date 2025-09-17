import { balanceActions, useBalanceStore } from './balanceStore';

export const initializeTestBalanceStoreData = () => {
  const currentState = useBalanceStore.getState();
  const isFirstTime = currentState.balance.current === 0 && currentState.portfolioBalance.total === 0;

  if (isFirstTime) {
    balanceActions.setBalance({
      current: 11250,
      forStocks: 1850
    });

    balanceActions.setPortfolioBalance({
      total: 4250.8,
      profit: 650.3,
      profitPercentage: 18.1
    });
  }
};
