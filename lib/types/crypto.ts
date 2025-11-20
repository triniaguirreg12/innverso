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

