import { formatUsdValue } from '@/utils/format';
import { StockInformationLineConfig } from '@/utils/market';

export const DEFAULT_STOCK_TICKERS = [
  'AAPL',
  'MSFT',
  'TSLA',
  'NVDA',
  'CSCO',
  'AMZN',
  'META',
  'GOOG',
  'NFLX',
  'BABA'
];

export const STOCK_INFORMATION_LINES: StockInformationLineConfig[] = [
  {
    label: 'totalEstimatedValue',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.totalValue ? { amount: data.totalValue.toLocaleString() } : null)
  }
];

export const STOCK_CONFIRMATION_INFORMATION_LINES: StockInformationLineConfig[] = [
  {
    label: 'tokens',
    value: 'tokenQuantity',
    valueColor: 'neutral-900',
    getParams: data => (data.quantity ? { quantity: data.quantity.toFixed(5) } : null)
  },
  {
    label: 'transactionFee',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.transactionFee ? { amount: formatUsdValue(data.transactionFee) } : null)
  },
  {
    label: 'total',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.total ? { amount: formatUsdValue(data.total) } : null)
  },
  {
    label: 'executionTime',
    value: 'timeInHours',
    valueColor: 'neutral-900',
    getParams: data => ({ timeInHours: '24' })
  }
];

export const EQUITIES_TABLE_COLUMNS_TITLE = ['symbol', 'variation', 'usdPrice'];

export enum StocksSide {
  BUY = 'BUY',
  SELL = 'SELL'
}
