import { HistoricalData } from './actions';

export enum PropertyStatus {
  HOLDING = 'holding',
  FINANCED = 'financed'
}

export type RealEstateData = {
  id: number;
  name: string;
  fractions: number;
  expectedReturn: number;
  totalInvested: number;
  status: PropertyStatus;
  className?: string;
};

export type ActionsData = {
  id: number;
  name: string;
  quantity: number;
  yieldPercentage: number;
  yieldValue: number;
  totalInvested: number;
  className?: string;
};

export type StockMarketData = {
  id: string;
  displayName: string;
  lastPrice: number;
  intradayVariation: number;
  marketCap: number;
  historicalPrices: HistoricalData[];
};
