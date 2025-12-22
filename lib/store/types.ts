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
  requestId: string | null;
  countryCode: string | null;
}

export interface OperationAddress {
  country: string;
  region: string;
  city: string;
  address: string;
  zipCode: string;
  apartment?: string;
}

export interface AuthState {
  tokens: AuthTokens;
  isAuthenticated: boolean;
  operationAddress: OperationAddress | null;
  setTokens: (tokens: AuthTokens) => void;
  setAccessToken: (accessToken: string) => void;
  setOtpToken: (accessToken: string) => void;
  setRequestId: (requestId: string) => void;
  setCountryCode: (countryCode: string) => void;
  setOperationAddress: (address: OperationAddress) => void;
  clearTokens: () => void;
  getAccessToken: () => string | null;
  getRequestId: () => string | null;
  getCountryCode: () => string | null;
  getOperationAddress: () => OperationAddress | null;
}
