export interface Balance {
  current: number;
  forStocks: number;
}

export interface PortfolioBalance {
  total: number;
  profit: number;
  profitPercentage: number;
}

export interface BalanceState {
  balance: Balance;
  portfolioBalance: PortfolioBalance;
  setBalance: (balance: Balance) => void;
  setPortfolioBalance: (portfolioBalance: PortfolioBalance) => void;
  updateCurrentBalance: (amount: number) => void;
  subtractFromCurrentBalance: (amount: number) => void;
  subtractFromStocksBalance: (amount: number) => void;
  updateStocksBalance: (amount: number) => void;
  addToCurrentBalance: (amount: number) => void;
  addToPortfolioBalance: (amount: number) => void;
  clearBalances: () => void;
}

export interface AuthTokens {
  accessToken: string | null;
}

export interface AuthState {
  tokens: AuthTokens;
  isAuthenticated: boolean;
  setTokens: (tokens: AuthTokens) => void;
  setAccessToken: (accessToken: string) => void;
  clearTokens: () => void;
  getAccessToken: () => string | null;
}
