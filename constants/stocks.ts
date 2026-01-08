import { formatUsdValue } from '@/utils/format';
import { StockInformationLineConfig } from '@/utils/market';

export const DEFAULT_STOCK_TICKERS = [
  'AAPL',
  'MSFT',
  'NVDA',
  'AMZN',
  'META',
  'GOOG',
  'NFLX',
  'TSLA',
  'CSCO',
  'BABA',
  'BRK.B',
  'JPM',
  'V',
  'MA',
  'HD',
  'PG',
  'UNH',
  'XOM',
  'CVX',
  'KO',
  'PEP',
  'ORCL',
  'ADBE',
  'CRM',
  'INTC',
  'AMD',
  'QCOM',
  'AVGO',
  'TXN',
  'IBM',
  'PLTR',
  'SHOP',
  'UBER',
  'PYPL',
  'INTU',
  'NOW',
  'SNOW',
  'CRWD',
  'PANW',
  'SMCI',
  'BA',
  'CAT',
  'GE',
  'UPS',
  'HON',
  'LMT',
  'DE',
  'MMM',
  'NKE',
  'MCD',
  'SBUX',
  'TMO',
  'MRK',
  'PFE',
  'ABBV',
  'LLY',
  'JNJ',
  'T',
  'VZ',
  'DIS',
  'WMT',
  'COST',
  'GS',
  'MS',
  'BLK',
  'SCHW',
  'SPGI',
  'RTX',
  'UNP',
  'LIN',
  'HOOD',
  'LOT',
  'DELL'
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
    getParams: data => (data.quantity ? { quantity: data.quantity } : null)
  },
  {
    label: 'total',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.totalValue ? { amount: formatUsdValue(data.totalValue) } : null)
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
