import { InformationLineProps } from '@/lib/types/common';
import { StockTransactionProps } from '@/lib/types/stocks';
import { TFunction } from 'i18next';

export interface InformationLineConfig {
  label: string;
  value: string;
  valueColor: string;
  getParams: (data: StockTransactionProps & Partial<StockTransactionProps>) => Record<string, any> | null;
}

export function getInformationLines(
  id: string,
  name: string,
  ticker: string,
  lastPrice: number,
  tMarket: TFunction,
  informationLines: InformationLineConfig[],
  totalValue: number,
  quantity?: number,
  transactionFee?: number,
  total?: number
): InformationLineProps[] {
  return informationLines.map(({ label, value, valueColor, getParams }) => {
    const fullData = {
      id,
      name,
      ticker,
      lastPrice,
      totalValue,
      quantity,
      transactionFee,
      total
    } as StockTransactionProps;

    const params = getParams(fullData);
    return {
      label: tMarket(label) as string,
      value: tMarket(value, params || {}) as string,
      valueColor
    };
  });
}
