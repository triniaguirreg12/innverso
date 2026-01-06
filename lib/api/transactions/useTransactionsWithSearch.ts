import { getTransactions } from '@/lib/services/transactions';
import type { GetTransactionsResponse, Transaction, TransactionType } from '@/lib/types/transactions';
import { MonthOption, generateMonthsList, getMonthDateRange } from '@/utils/transactions';
import { useCallback, useEffect, useMemo, useState } from 'react';

interface UseTransactionsWithSearchOptions {
  types?: TransactionType[];
  initialLimit?: number;
  paginationLimit?: number;
}

interface UseTransactionsWithSearchReturn {
  transactions: Transaction[];
  isLoading: boolean;
  isLoadingMore: boolean;
  hasMore: boolean;
  error: string | null;
  searchTerm: string;
  selectedMonthIndex: number;
  months: MonthOption[];
  setSearchTerm: (term: string) => void;
  setSelectedMonthIndex: (index: number) => void;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
}

export const useTransactionsWithSearch = (
  options: UseTransactionsWithSearchOptions = {}
): UseTransactionsWithSearchReturn => {
  const { types, initialLimit = 70, paginationLimit = 20 } = options;

  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [lastId, setLastId] = useState<number | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTermState] = useState('');
  const [selectedMonthIndex, setSelectedMonthIndexState] = useState(-1);

  const months = useMemo(() => generateMonthsList('en'), []);

  const fetchTransactions = useCallback(
    async (isRefresh: boolean = false) => {
      try {
        if (isRefresh) {
          setIsLoading(true);
          setTransactions([]);
          setLastId(undefined);
        }

        const dateRange =
          selectedMonthIndex >= 0 ? getMonthDateRange(selectedMonthIndex, months) : null;

        const params: {
          limit: number;
          search_term?: string;
          start_date?: string;
          end_date?: string;
          types?: TransactionType[];
        } = {
          limit: initialLimit
        };

        if (searchTerm) {
          params.search_term = searchTerm;
        }

        if (dateRange) {
          params.start_date = dateRange.startDate;
          params.end_date = dateRange.endDate;
        }

        if (types && types.length > 0) {
          params.types = types;
        }

        const response: GetTransactionsResponse = await getTransactions(params);

        setTransactions(response.transactions);
        setHasMore(response.has_more);
        setLastId(response.last_id);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load transactions');
      } finally {
        setIsLoading(false);
      }
    },
    [searchTerm, selectedMonthIndex, months, initialLimit, types]
  );

  const loadMore = useCallback(async () => {
    if (!hasMore || isLoadingMore || !lastId) return;

    try {
      setIsLoadingMore(true);

      const dateRange =
        selectedMonthIndex >= 0 ? getMonthDateRange(selectedMonthIndex, months) : null;

      const params: {
        limit: number;
        search_after: number;
        search_term?: string;
        start_date?: string;
        end_date?: string;
        types?: TransactionType[];
      } = {
        limit: paginationLimit,
        search_after: lastId
      };

      if (searchTerm) {
        params.search_term = searchTerm;
      }

      if (dateRange) {
        params.start_date = dateRange.startDate;
        params.end_date = dateRange.endDate;
      }

      if (types && types.length > 0) {
        params.types = types;
      }

      const response: GetTransactionsResponse = await getTransactions(params);

      setTransactions((prev) => [...prev, ...response.transactions]);
      setHasMore(response.has_more);
      setLastId(response.last_id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load more transactions');
    } finally {
      setIsLoadingMore(false);
    }
  }, [hasMore, isLoadingMore, lastId, searchTerm, selectedMonthIndex, months, paginationLimit, types]);

  const setSearchTerm = useCallback((term: string) => {
    setSearchTermState(term);
  }, []);

  const setSelectedMonthIndex = useCallback(
    (index: number) => {
      if (selectedMonthIndex === index) {
        setSelectedMonthIndexState(-1);
      } else {
        setSelectedMonthIndexState(index);
      }
    },
    [selectedMonthIndex]
  );

  const refresh = useCallback(async () => {
    await fetchTransactions(true);
  }, [fetchTransactions]);

  useEffect(() => {
    fetchTransactions(true);
  }, [searchTerm, selectedMonthIndex]);

  return {
    transactions,
    isLoading,
    isLoadingMore,
    hasMore,
    error,
    searchTerm,
    selectedMonthIndex,
    months,
    setSearchTerm,
    setSelectedMonthIndex,
    loadMore,
    refresh
  };
};

