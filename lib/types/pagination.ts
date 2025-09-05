export interface PaginationOptions {
  limit: number;
  offset: number;
  total: number;
  previousOffset: number | null;
  nextOffset: number | null;
  totalPages: number;
}

export interface DataWithPagination<T> {
  data: T[];
  pagination: PaginationOptions;
}
