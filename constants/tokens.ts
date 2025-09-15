import { TokenInformationLineConfig } from '@/lib/types/realEstate';

export const TOKEN_INFORMATION_LINES: TokenInformationLineConfig[] = [
  {
    label: 'estimatedValuePerFraction',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.fractionValue ? { amount: data.fractionValue.toLocaleString() } : null)
  },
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
    getParams: data => (data.totalValue ? { amount: data.totalValue.toLocaleString() } : null)
  },
  {
    label: 'transactionFee',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.transactionFee ? { amount: data.transactionFee.toLocaleString() } : null)
  },
  {
    label: 'total',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.total ? { amount: data.total.toLocaleString() } : null)
  }
];
