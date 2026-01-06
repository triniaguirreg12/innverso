import { StocksSide } from '@/constants/stocks';
import { PaginationOptions } from '@/lib/types/pagination';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

import { Action, HistoricalData } from './actions';
import { InteractiveBrokerPeriod } from './market';

export interface GetStock {
  data: {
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
  }[];
}

export interface GetStockResponse {
  data: GetStock['data'];
  pagination: PaginationOptions;
}

export interface GetStockRequestVariables {
  limit?: number;
  offset?: number;
  search?: string;
  orderBy?: string;
  sort?: string;
}

export interface StockItemProps {
  data: StockItemPropsData;
  onPress?: () => void;
}

export interface StockItemPropsData {
  id: string;
  ticker: string;
  name: string;
  lastPrice: number;
  lastYieldPercentage: number;
  section: string;
  subSection: string;
  historicalPrices: HistoricalData[];
  icon: FC<SvgProps>;
  activity: string;
  marketCap: number;
  intradayVariation: number;
}

export interface StockProps {
  stocks: StockItemPropsData[];
}

export type StockDetails = {
  key: string;
  translationKey: string;
  getParams: (data: StockItemPropsData) => Record<string, any> | null;
};

export interface StockInformationLineConfig {
  label: string;
  value: string;
  valueColor: string;
  getParams: (data: StockItemPropsData & Partial<StockTransactionProps>) => Record<string, any> | null;
}

export interface StockTransactionProps extends Action {
  quantity: number;
  totalValue: number;
  transactionFee: number;
  total: number;
}

export interface GetStocksByTickersRequestVariables {
  tickers: string[];
  search?: string;
}

export interface GetStockByPeriodGraphRequestVariables {
  conId: string;
  periodType: InteractiveBrokerPeriod;
}

export interface GetStocksByTickersResponse {
  data: GetStock['data'];
}

export interface StocksResponse {
  data: StocksObtainerContract[];
}

export interface StocksRequestVariables {
  contractId: string;
  quantity: number;
  price: number;
  side: StocksSide;
}

export interface Candle {
  openingPrice: number;
  closingPrice: number;
  highestPrice: number;
  lowestPrice: number;
  volumeInBar: number;
  timestamp: string;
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

export interface StocksObtainerContract {
  ticker: string;
  conId: string;
  name: string;
  section: string;
  group: string;
  sectionGroup: string;
  exchange: string;
  currency: string;
  lastPrice: number;
  changePercentageSinceClosing: number;
  lastPriceUpdatedAt: string;
  history: {
    periods: { [key: string]: Period };
  };
}

export interface GetStocksInfoResponse {
  stocks: StocksObtainerContract[];
}

export interface GetAvailableStocksResponse {
  quantity: number;
}

export interface GetAvailableStocksRequestVariables {
  contractId: string;
}
