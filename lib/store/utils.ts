import { balanceActions } from './balanceStore';

export const initializeTestBalanceStoreData = () => {
  balanceActions.setBalance({
    current: 0,
    forStocks: 0
  });

  balanceActions.setPortfolioBalance({
    total: 0,
    profit: 0,
    profitPercentage: 0
  });
};
