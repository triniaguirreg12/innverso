export enum PortfolioTimePeriodType {
  INTRADAY = 'intraday',
  DAILY = 'daily'
}

export interface PortfolioSnapshot {
  date: string;
  stocksTotalValue: number;
  realEstateTotalValue: number;
  balance: number;
  totalPortfolioValue: number;
}

export interface PortfolioVariation {
  absoluteChange: number;
  percentageChange: number;
  previousValue: number;
  currentValue: number;
}

export interface PortfolioHistoricalChange {
  absoluteChange: number;
  percentageChange: number;
  initialValue: number;
  finalValue: number;
  periodDays: number;
}

export interface GetPortfolioResponse {
  stocks: {
    investedAssets: Stock[];
    totalInvested: number;
    yieldPercentage: number;
    totalValue: number;
  };
  realEstate: {
    investedAssets: RealEstateAsset[];
    totalInvested: number;
    yieldPercentage: number;
    totalValue: number;
  };
  currentPortfolioValue: number;
  currentPercentageChange: number;
  history: PortfolioSnapshot[];
  intradayHistory: PortfolioSnapshot[];
  intradayPercentageChange: number;
  variation: PortfolioVariation;
  historicalChange: PortfolioHistoricalChange;
}

export interface RealEstateAsset {
  name: string;
  ticker: string;
  id: number;
  quantity: number;
  totalInvested: number;
  totalYield: number;
  percentageOfTotalValue: number;
  yieldPercentage: number;
  status: string;
}

export interface Stock {
  contractId: number;
  id: number;
  name: string;
  ticker: string;
  quantity: number;
  totalInvested: number;
  totalYield: number;
  yieldPercentage: number;
  percentageOfTotalValue: number;
  totalValuePerInvestment: number;
  className: string;
}
