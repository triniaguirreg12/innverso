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

export type CryptoAction = {
  id: string;
  symbol: string;
  name: string;
  lastPrice: number;
  lastYieldPercentage: number;
  historicalPrices: HistoricalData[];
  icon: React.FC<SvgProps>;
};
