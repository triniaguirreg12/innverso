export type Currency = 'USD' | 'CLP';

export interface CurrencyOption {
  code: Currency;
  name: string;
}

export interface DepositQuote {
  originalAmount: number;
  convertedAmount: number;
}

