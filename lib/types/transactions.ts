// Transaction Types
export type TransactionType =
  | 'incoming_transfer'
  | 'outgoing_transfer'
  | 'deposit'
  | 'withdrawal'
  | 'reward'
  | 'cashback'
  | 'card_spending'
  | 'reversal'
  | 'refund'
  | 'total_refund'
  | 'partial_reversal'
  | 'salary'
  | 'investment'
  | 'top_up'
  | 'external_transfer'
  | 'external_provider_transfer'
  | 'token_investment'
  | 'token_disinvestment'
  | 'card_replacement_fee'
  | 'card_activation_fee'
  | 'card_monthly_fee'
  | 'buy_stock'
  | 'sell_stock'
  | 'real_estate_investment';

// Transaction Status
export type TransactionStatus = 'pending' | 'completed' | 'failed' | 'cancelled' | 'delivered';

// Stock Order (for buy_stock transactions)
export interface StockOrder {
  stock_name: string;
  quantity: number;
  price_per_stock: number;
  contract_id?: string;
  side: 'BUY' | 'SELL';
}

// Transaction Participant
export interface TransactionParticipant {
  first_name?: string;
  last_name?: string;
  avatar?: string;
}

// Transaction
export interface Transaction {
  id: number;
  type: TransactionType;
  amount: number;
  fee: number;
  currency_type: string;
  status: TransactionStatus;
  created_at: string;
  memo?: string;
  participant?: TransactionParticipant;
  bank_account_name?: string;
  bank_account_alias?: string;
  name?: string;
  title?: string;
  stock_order?: StockOrder;
}

// Get Transactions Request
export interface GetTransactionsRequest {
  limit?: number;
  search_after?: number;
  search_term?: string;
  start_date?: string;
  end_date?: string;
  types?: TransactionType[];
}

// Get Transactions Response
export interface GetTransactionsResponse {
  transactions: Transaction[];
  last_id?: number;
  has_more: boolean;
}

// Legacy interfaces (for backward compatibility)
export interface TransactionListItem {
  title: string;
  ticker: string;
  amount: string;
  change: number;
  up: boolean;
}

export interface GetTransactionsRequestVariables {
  limit?: number;
  offset?: number;
  search?: string;
  orderBy?: string;
  sort?: string;
}
