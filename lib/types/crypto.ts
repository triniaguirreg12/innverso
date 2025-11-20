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

