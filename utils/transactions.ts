import { TransactionStatus, TransactionType } from '@/lib/types/transactions';

export interface MonthOption {
  label: string;
  startDate: Date;
  endDate: Date;
}

export const generateMonthsList = (locale: string = 'en'): MonthOption[] => {
  const months: MonthOption[] = [];
  const now = new Date();

  const generate5LastYearMonthsList = (currentDate: Date): Date[] => {
    const result: Date[] = [];

    for (let i = currentDate.getMonth(); i >= 0; i--) {
      result.push(new Date(currentDate.getFullYear(), i, 1));
    }

    for (let year = currentDate.getFullYear() - 1; year >= currentDate.getFullYear() - 4; year--) {
      for (let month = 11; month >= 0; month--) {
        result.push(new Date(year, month, 1));
      }
    }

    return result;
  };

  const dateList = generate5LastYearMonthsList(now);

  dateList.forEach((date) => {
    const startOfMonth = new Date(date.getFullYear(), date.getMonth(), 1);
    const endOfMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0, 23, 59, 59);

    const formatter = new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' });
    const label = formatter.format(date);

    months.push({
      label: label.charAt(0).toUpperCase() + label.slice(1),
      startDate: startOfMonth,
      endDate: endOfMonth
    });
  });

  return months;
};

export const getMonthDateRange = (
  monthIndex: number,
  months: MonthOption[]
): { startDate: string; endDate: string } | null => {
  if (monthIndex < 0 || monthIndex >= months.length) {
    return null;
  }

  const month = months[monthIndex];
  return {
    startDate: month.startDate.toISOString(),
    endDate: month.endDate.toISOString()
  };
};

export const formatTransactionAmount = (
  amount: number,
  currencyType: string,
  type: TransactionType,
  isIncoming: boolean = false
): string => {
  const absoluteAmount = Math.abs(amount);
  const formattedAmount = absoluteAmount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const currencySymbol = currencyType === 'USD' || currencyType === 'USDs' ? '$' : currencyType;

  const isPositive =
    type === 'deposit' ||
    type === 'incoming_transfer' ||
    type === 'reward' ||
    type === 'cashback' ||
    type === 'reversal' ||
    type === 'refund' ||
    type === 'total_refund' ||
    type === 'partial_reversal' ||
    type === 'salary' ||
    isIncoming;

  const sign = isPositive ? '+' : '-';

  return `${sign} ${currencySymbol} ${formattedAmount}`;
};

export const getTransactionTypeLabel = (
  type: TransactionType,
  t: (key: string) => string
): string => {
  const labels: Record<TransactionType, string> = {
    deposit: t('transactionTypeDeposit'),
    withdrawal: t('transactionTypeWithdrawal'),
    incoming_transfer: t('transactionTypeIncomingTransfer'),
    outgoing_transfer: t('transactionTypeOutgoingTransfer'),
    buy_stock: t('transactionTypeBuyStock'),
    sell_stock: t('transactionTypeSellStock'),
    real_estate_investment: t('transactionTypeRealEstateInvestment'),
    reward: t('transactionTypeReward'),
    cashback: t('transactionTypeCashback'),
    card_spending: t('transactionTypeCardSpending'),
    reversal: t('transactionTypeReversal'),
    refund: t('transactionTypeRefund'),
    total_refund: t('transactionTypeTotalRefund'),
    partial_reversal: t('transactionTypePartialReversal'),
    salary: t('transactionTypeSalary'),
    investment: t('transactionTypeInvestment'),
    top_up: t('transactionTypeTopUp'),
    external_transfer: t('transactionTypeExternalTransfer'),
    external_provider_transfer: t('transactionTypeExternalProviderTransfer'),
    token_investment: t('transactionTypeTokenInvestment'),
    token_disinvestment: t('transactionTypeTokenDisinvestment'),
    card_replacement_fee: t('transactionTypeCardReplacementFee'),
    card_activation_fee: t('transactionTypeCardActivationFee'),
    card_monthly_fee: t('transactionTypeCardMonthlyFee')
  };

  return labels[type] || type;
};

export const getStatusColor = (
  status: TransactionStatus
): { backgroundColor: string; textColor: string; borderColor: string } => {
  switch (status) {
    case 'delivered':
    case 'completed':
      return { backgroundColor: 'bg-transparent', textColor: 'text-green-500', borderColor: 'border-green-500' };
    case 'pending':
      return { backgroundColor: 'bg-transparent', textColor: 'text-yellow-400', borderColor: 'border-yellow-400' };
    case 'failed':
    case 'cancelled':
      return { backgroundColor: 'bg-transparent', textColor: 'text-red-500', borderColor: 'border-red-500' };
    default:
      return { backgroundColor: 'bg-transparent', textColor: 'text-neutral-400', borderColor: 'border-neutral-400' };
  }
};

export const getStatusLabel = (status: TransactionStatus, t: (key: string) => string): string => {
  const labels: Record<TransactionStatus, string> = {
    delivered: t('statusDelivered'),
    completed: t('statusCompleted'),
    pending: t('statusPending'),
    failed: t('statusFailed'),
    cancelled: t('statusCancelled')
  };

  return labels[status] || status;
};

export const isTransferType = (type: TransactionType): boolean => {
  return type === 'incoming_transfer' || type === 'outgoing_transfer';
};

export const isPositiveTransaction = (type: TransactionType): boolean => {
  return (
    type === 'deposit' ||
    type === 'incoming_transfer' ||
    type === 'reward' ||
    type === 'cashback' ||
    type === 'reversal' ||
    type === 'refund' ||
    type === 'total_refund' ||
    type === 'partial_reversal' ||
    type === 'salary'
  );
};

export const groupTransactionsByDate = <T extends { created_at: string }>(
  transactions: T[]
): Map<string, T[]> => {
  const grouped = new Map<string, T[]>();

  transactions.forEach((transaction) => {
    const date = new Date(transaction.created_at);
    const dateKey = new Date(date.getFullYear(), date.getMonth(), date.getDate()).toISOString();

    if (!grouped.has(dateKey)) {
      grouped.set(dateKey, []);
    }
    grouped.get(dateKey)!.push(transaction);
  });

  return grouped;
};

export const formatTransactionDate = (dateString: string, locale: string = 'en'): string => {
  const date = new Date(dateString);
  const now = new Date();
  const yesterday = new Date(now);
  yesterday.setDate(yesterday.getDate() - 1);

  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const isYesterday =
    date.getDate() === yesterday.getDate() &&
    date.getMonth() === yesterday.getMonth() &&
    date.getFullYear() === yesterday.getFullYear();

  if (isToday) {
    return locale === 'es' ? 'Hoy' : 'Today';
  }

  if (isYesterday) {
    return locale === 'es' ? 'Ayer' : 'Yesterday';
  }

  const formatter = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return formatter.format(date);
};

export const formatTransactionTime = (dateString: string, locale: string = 'en'): string => {
  const date = new Date(dateString);
  const formatter = new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
    hour12: locale === 'en'
  });

  return formatter.format(date);
};

