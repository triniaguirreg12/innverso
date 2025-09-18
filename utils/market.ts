import { InformationLineProps } from '@/lib/types/common';
import { TFunction } from 'i18next';

export interface StockTransactionData {
  id: string;
  name: string;
  ticker: string;
  lastPrice: number;
  totalValue: number;
  quantity: number;
  transactionFee: number;
  total: number;
}

export interface StockInformationLineConfig {
  label: string;
  value: string;
  valueColor: string;
  getParams: (data: StockTransactionData) => Record<string, string | number> | null;
}

export function getStockInformationLines(
  id: string,
  name: string,
  ticker: string,
  lastPrice: number,
  tMarket: TFunction,
  informationLines: StockInformationLineConfig[],
  totalValue: number,
  quantity?: number,
  transactionFee?: number,
  total?: number
): InformationLineProps[] {
  return informationLines.map(({ label, value, valueColor, getParams }) => {
    const fullData: StockTransactionData = {
      id,
      name,
      ticker,
      lastPrice,
      totalValue,
      quantity: quantity || 0,
      transactionFee: transactionFee || 0,
      total: total || 0
    };

    const params = getParams(fullData);
    return {
      label: tMarket(label) as string,
      value: tMarket(value, params || {}) as string,
      valueColor
    };
  });
}
