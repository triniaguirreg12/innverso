import { PortfolioInfoTab } from '@/components/business/PortfolioMain/components/PortfolioTabs/components/PortfolioTab';
import { SvgProps } from 'react-native-svg';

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

export type CryptoMarketData = {
  id: string;
  displayName: string;
  symbol: string;
  lastPrice: number;
  intradayVariation: number;
  marketCap: number;
  volume24h: number;
  icon: React.FC<SvgProps>;
};

export type PortfolioData =
  | {
      type: PortfolioInfoTab.REAL_ESTATE;
      percentageYielded: number;
      data: RealEstateData[];
    }
  | {
      type: PortfolioInfoTab.ACTIONS;
      percentageYielded: number;
      data: ActionsData[];
    };
