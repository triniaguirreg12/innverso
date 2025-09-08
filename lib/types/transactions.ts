export interface TransactionListItem {
  title: string;
  ticker: string;
  amount: string;
  change: string;
  up: boolean;
}

export interface GetTransactionsResponse {
  data: TransactionListItem[];
}

export interface GetTransactionsRequestVariables {
  limit?: number;
  offset?: number;
  search?: string;
  orderBy?: string;
  sort?: string;
}
