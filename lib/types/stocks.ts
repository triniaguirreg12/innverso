import { PaginationOptions } from '@/lib/types/pagination';
import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

export interface GetStock {
  data: {
    id: string;
    companyName: string;
    stockName: string;
    activity: string;
    marketCap: number;
    lastPrice: number;
    intradayVariation: number;
    icon: React.FC<SvgProps>;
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
  companyName: string;
  stockName: string;
  activity: string;
  marketCap: number;
  lastPrice: number;
  intradayVariation: number;
  icon: FC<SvgProps>;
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

export interface StockTransactionProps extends StockItemPropsData {
  quantity: number;
  totalValue: number;
  transactionFee: number;
  total: number;
}
