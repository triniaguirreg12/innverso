export interface AvailableCrypto {
  id: number;
  name: string;
  symbol: string;
  decimals: number;
  logo: string;
  curveType: string;
  currenciesAvailable: string[];
}

export interface GetAvailableCryptosResponse {
  cryptos: AvailableCrypto[];
}

export interface CreateCryptoDepositQuoteRequest {
  sourceCurrency: string;
  targetCurrency: string;
  sourceAmount: number;
}

export interface CryptoDepositQuoteResponse {
  quoteId: string;
  koyweFee: number;
  networkFee: number;
  amountIn: number;
  amountOut: number;
  exchangeRate: number;
  validUntil: string;
  paymentMethodId?: string;
}

export interface AcceptCryptoDepositRequest {
  sourceCurrency: string;
  targetCurrency: string;
  quoteId: string;
  koyweFee: number;
  networkFee: number;
  amountIn: number;
  amountOut: number;
  exchangeRate: number;
  validUntil: string;
  paymentMethodId: string;
}

export interface CryptoDepositUrlInfo {
  amount: number;
  currency: string;
  fee: number;
  rate: number;
  _rate: string;
  amount_usd: number;
  _amount_usd: string;
}

export interface CryptoDepositUrlResponse {
  url: string;
  info: CryptoDepositUrlInfo;
}

export interface CryptoDepositBankDetails {
  id?: string;
  name?: string;
  beneficiary_name?: string;
  _beneficiary_name?: string;
  code?: string;
  _code?: string;
}

export interface CryptoDepositBankData {
  account_number?: string;
  details: CryptoDepositBankDetails;
  _details?: string;
  routing_number?: string;
  _routing_number?: string;
  memo?: string;
  _memo?: string;
}

export interface CryptoDepositBankInfo {
  amount: number;
  currency: string;
  fee: number;
  rate: number;
  _rate?: string;
  order_id: string;
  _order_id?: string;
  amount_usd: number;
  _amount_usd?: string;
}

export interface CryptoDepositBankResponse {
  bank: CryptoDepositBankData;
  info: CryptoDepositBankInfo;
}

export interface CryptoBalance {
  symbol: string;
  balance: number;
  transactionId: string;
  type: string;
  createdAt: string;
  name: string;
  decimals: number;
  logo: string;
}

export interface GetCryptoBalancesResponse {
  balances: CryptoBalance[];
}

export interface CreateCryptoWithdrawalQuoteRequest {
  sourceCurrency: string;
  targetCurrency: string;
  sourceAmount?: number;
  targetAmount?: number;
}

export interface CryptoWithdrawalQuoteResponse {
  quoteId: string;
  koyweFee: number;
  networkFee: number;
  amountIn: number;
  amountOut: number;
  exchangeRate: number;
  validUntil: string;
  paymentMethodId?: string;
}

export interface SetCryptoWithdrawalRequest {
  quoteId: string;
  koyweFee: number;
  networkFee: number;
  amountIn: number;
  amountOut: number;
  exchangeRate: number;
  paymentMethodId?: string;
  validUntil: string;
  bankAccountId: number;
  rate: number;
}

export interface SetCryptoWithdrawalResponse {
  success: boolean;
}
