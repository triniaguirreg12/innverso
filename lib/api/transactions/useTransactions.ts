import type { GetTransactionsRequestVariables, GetTransactionsResponse } from '@/lib/types/transactions';
import { createQuery } from 'react-query-kit';

const MOCK_TRANSACTIONS: GetTransactionsResponse = {
  data: [
    {
      title: 'Compra – APPLE',
      ticker: 'AAPL',
      amount: '$1,200',
      change: '+5.80%',
      up: true
    },
    {
      title: 'Compra – Tesla',
      ticker: 'TSLA',
      amount: '$1,200',
      change: '-5.80%',
      up: false
    },
    {
      title: 'Compra – Tesla',
      ticker: 'TSLA',
      amount: '$1,200',
      change: '+5.80%',
      up: true
    }
  ]
};

export const useTransactions = createQuery<
  GetTransactionsResponse | undefined,
  GetTransactionsRequestVariables
>({
  queryKey: ['/transactions'],
  fetcher: async () => MOCK_TRANSACTIONS
});
