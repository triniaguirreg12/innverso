import { SvgProps } from 'react-native-svg';

export type HistoricalDataValue = {
  timestamp: number;
  price: number;
};

export type HistoricalData = {
  type: string;
  maxPrice: number;
  minPrice: number;
  volumeInPeriod: number;
  openPrice: number;
  closePrice: number;
  values: HistoricalDataValue[];
};

export interface Action {
  id: string;
  ticker: string;
  name: string;
  lastPrice: number;
  lastYieldPercentage: number;
  section: string;
  subSection: string;
  historicalPrices: HistoricalData[];
  icon: React.FC<SvgProps>;
  activity: string;
  marketCap: number;
  intradayVariation: number;
}

export interface GetStocksInfoByPeriodResponse {
  stockPeriod: Period;
}

export interface Period {
  lastPeriodUpdateAt: string;
  highestPriceInPeriod: number;
  lowestPriceInPeriod: number;
  openingPriceOfPeriod: number;
  closingPriceInPeriod: number;
  volumeInPeriod: number;
  graph: Candle[];
}

export interface Candle {
  openingPrice: number;
  closingPrice: number;
  highestPrice: number;
  lowestPrice: number;
  volumeInBar: number;
  timestamp: string;
}
