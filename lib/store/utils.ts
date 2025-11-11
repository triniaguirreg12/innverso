import { balanceActions } from './balanceStore';

export const initializeTestBalanceStoreData = () => {
  balanceActions.setBalance({
    current: 31250,
    forStocks: 3850
  });

  balanceActions.setPortfolioBalance({
    total: 4250.8,
    profit: 650.3,
    profitPercentage: 18.1
  });
};
