import { PaginationOptions } from '@/lib/types/pagination';

export function getNextPageParam(pagination: PaginationOptions): number | undefined {
  const { nextOffset, offset, limit, total } = pagination;

  const totalLoaded = offset + limit;
  const hasNoNextOffset = nextOffset === null;
  const hasLoadedAllItems = totalLoaded >= total;
  const nextOffsetExceedsTotal = nextOffset !== null && nextOffset >= total;

  const hasNoMorePages = hasNoNextOffset || hasLoadedAllItems || nextOffsetExceedsTotal;

  return hasNoMorePages ? undefined : nextOffset;
}
