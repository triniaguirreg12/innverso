import type { GetTransactionsRequestVariables, GetTransactionsResponse } from '@/lib/types/transactions';
import { createQuery } from 'react-query-kit';

const MOCK_TRANSACTIONS: GetTransactionsResponse = {
  data: [
    {
      title: 'Compra – APPLE',
      ticker: 'AAPL',
      amount: '$1200',
      change: 4.2,
      up: true
    },
    {
      title: 'Compra – Tesla',
      ticker: 'TSLA',
      amount: '$1200',
      change: -5.8,
      up: false
    },
    {
      title: 'Compra – Microsoft',
      ticker: 'MSFT',
      amount: '$1000',
      change: 3.5,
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
