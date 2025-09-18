import { CRYPTO_INFORMATION_LINES } from '@/constants/crypto';
import { InformationLineProps } from '@/lib/types/common';
import { TFunction } from 'i18next';

export interface CryptoTransactionData {
  id: string;
  name: string;
  symbol: string;
  lastPrice: number;
  equivalentQuantity: number;
  totalValue: number;
  fee?: number;
  total?: number;
}

export interface CryptoInformationLineConfig {
  label: string;
  value: string;
  valueColor: string;
  getParams: (data: CryptoTransactionData) => Record<string, string | number> | null;
}

export function getCryptoInformationLines(
  id: string,
  name: string,
  symbol: string,
  lastPrice: number,
  tMarket: TFunction,
  usdAmount: number,
  equivalentQuantity: number,
  dataToShow: CryptoInformationLineConfig[],
  fee?: number,
  total?: number
): InformationLineProps[] {
  return dataToShow.map(({ label, value, valueColor, getParams }) => {
    const fullData: CryptoTransactionData = {
      id,
      name,
      symbol,
      lastPrice,
      totalValue: usdAmount,
      equivalentQuantity: equivalentQuantity || 0,
      fee: fee || 0,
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
