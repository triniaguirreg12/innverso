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
    label: 'total',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.totalValue ? { amount: formatUsdValue(data.totalValue) } : null)
  },
  {
    label: 'yieldPercentageLabel',
    value: 'yieldPercentage',
    valueColor: 'green-500',
    getParams: data => (data.estimatedYield ? { percentage: data.estimatedYield.toFixed(2) } : null)
  },
  {
    label: 'expectedYield',
    value: 'yieldAmount',
    valueColor: 'green-500',
    getParams: data => {
      if (data.totalValue && data.estimatedYield) {
        const yieldAmount = data.totalValue * (data.estimatedYield / 100);
        return { amount: formatUsdValue(yieldAmount) };
      }
      return null;
    }
  }
];
