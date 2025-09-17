import { TokenInformationLineConfig } from '@/lib/types/realEstate';
import { formatUsdValue } from '@/utils/format';

export const TOKEN_INFORMATION_LINES: TokenInformationLineConfig[] = [
  {
    label: 'totalEstimatedValue',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.totalValue ? { amount: data.totalValue.toLocaleString() } : null)
  }
];

export const TOKEN_CONFIRMATION_INFORMATION_LINES: TokenInformationLineConfig[] = [
  {
    label: 'tokens',
    value: 'tokenQuantity',
    valueColor: 'neutral-900',
    getParams: data => (data.quantity ? { quantity: data.quantity } : null)
  },
  {
    label: 'totalEstimatedValue',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.totalValue ? { amount: formatUsdValue(data.totalValue) } : null)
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
  }
];
