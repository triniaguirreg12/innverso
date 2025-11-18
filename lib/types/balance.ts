// Conversion
export interface Conversion {
  currency: string;
  amount: number;
  usdAmount?: number;
  rate?: number;
}

// Balance Response
export interface BalanceResponse {
  currency_type: string;
  settled: number;
  conversions: Conversion[];
  fixedBalance?: number;
}

// Get Balance Request
export interface GetBalanceRequest {
  currencies?: string[];
}

// Exchange Rate Request
export interface ExchangeRateRequest {
  currencies: string[];
  type: 'deposit' | 'withdrawal' | 'transfer';
}

// Exchange Rate Response
export interface ExchangeRateResponse {
  currency_type: string;
  conversions: Conversion[];
}

// Employee Balance Response (if applicable)
export interface EmployeeBalanceResponse {
  balance: number;
  currency: string;
}

