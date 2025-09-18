import { PaginationOptions } from '@/lib/types/pagination';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

import { Action, HistoricalData } from './actions';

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
  activity: string;
  marketCap: number;
  lastPrice: number;
  intradayVariation: number;
  icon: FC<SvgProps>;
  historicalPrices: HistoricalData[];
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
