import type { Transaction, TransactionListItem } from '@/lib/types/transactions';

/**
 * Transforms API Transaction data to TransactionListItem for display
 * @param transaction - Raw transaction from API
 * @returns TransactionListItem - Formatted transaction for UI display
 */
export function transformTransaction(transaction: Transaction): TransactionListItem {
  // Format transaction type as title (e.g., "deposit" -> "Deposit", "incoming_transfer" -> "Incoming Transfer")
  const title = transaction.type
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  // Use currency type as ticker
  const ticker = transaction.currency_type || 'USD';

  // Format amount as string with currency
  const amount = `${transaction.amount.toFixed(2)} ${ticker}`;

  return {
    title,
    ticker,
    amount,
    change: 0, // No change/profit data in current API response
    up: false  // Default to false
  };
}

/**
 * Transforms an array of API Transactions to TransactionListItems
 * @param transactions - Array of raw transactions from API
 * @returns Array of formatted transactions for UI display
 */
export function transformTransactions(transactions: Transaction[]): TransactionListItem[] {
  return transactions.map(transformTransaction);
}

