import { PortfolioInfoTab } from '@/components/business/PortfolioMain/components/PortfolioTabs/components/PortfolioTab';
import { SvgProps } from 'react-native-svg';

import { HistoricalData } from './actions';

export enum TimePeriodType {
  LAST_DAY = 'lastDay',
  LAST_3_DAYS = 'last3Days',
  LAST_WEEK = 'lastWeek',
  LAST_MONTH = 'lastMonth',
  LAST_6_MONTHS = 'last6Months',
  LAST_YEAR = 'lastYear'
}

export enum PropertyStatus {
  HOLDING = 'holding',
  FINANCED = 'financed'
}

export enum InteractiveBrokerPeriod {
  LAST_DAY = '24H',
  LAST_3_DAYS = '3D',
  LAST_WEEK = '1W',
  LAST_MONTH = '1M',
  LAST_6_MONTHS = '6M',
  LAST_YEAR = '1Y'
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
  ticker: string;
  quantity: number;
  yieldPercentage: number;
  yieldValue: number;
  totalInvested: number;
  className?: string;
  contractId?: number;
  percentageOfTotalValue?: number;
  totalValuePerInvestment?: number;
};

export type CryptoData = {
  id: number;
  name: string;
  symbol: string;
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
  historicalPrices: HistoricalData[];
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
    }
  | {
      type: PortfolioInfoTab.CRYPTO;
      percentageYielded: number;
      data: CryptoData[];
    };
