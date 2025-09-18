import { CryptoInformationLineConfig } from '@/utils/crypto';
import { formatUsdValue } from '@/utils/format';

export const CRYPTO_INFORMATION_LINES: CryptoInformationLineConfig[] = [
  {
    label: 'lastPriceTitle',
    value: 'lastPrice',
    valueColor: 'neutral-900',
    getParams: data => ({ lastPrice: data.lastPrice.toLocaleString() })
  },
  {
    label: 'equivalentQuantityTitle',
    value: 'equivalentQuantity',
    valueColor: 'neutral-900',
    getParams: data => ({ equivalentQuantity: data.equivalentQuantity.toFixed(9), symbol: data.symbol })
  }
];

export const CRYPTO_CONFIRMATION_INFORMATION_LINES: CryptoInformationLineConfig[] = [
  //  id,
  //     name,
  //     symbol,
  //     lastPrice,
  //     totalValue: usdAmount,
  //     equivalentQuantity: equivalentQuantity || 0
  {
    label: 'productNameTitle',
    value: 'productName',
    valueColor: 'neutral-900',
    getParams: data => ({ productName: data.name })
  },
  {
    label: 'symbol',
    value: 'productSymbol',
    valueColor: 'neutral-900',
    getParams: data => ({ symbol: data.symbol })
  },
  {
    label: 'lastPriceTitle',
    value: 'lastPrice',
    valueColor: 'neutral-900',
    getParams: data => ({ lastPrice: data.lastPrice.toLocaleString() })
  },
  {
    label: 'equivalentQuantityTitle',
    value: 'equivalentQuantity',
    valueColor: 'neutral-900',
    getParams: data => ({ equivalentQuantity: data.equivalentQuantity.toFixed(9), symbol: data.symbol })
  },
  {
    label: 'totalEstimatedValue',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.totalValue ? { amount: formatUsdValue(data.totalValue, 2, false) } : null)
  },
  {
    label: 'transactionFee',
    value: 'amountUsd',
    valueColor: 'neutral-900',
    getParams: data => (data.fee ? { amount: formatUsdValue(data.fee, 2, false) } : null)
  }
];
