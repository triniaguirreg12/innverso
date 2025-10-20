import { getProperties } from '@/lib/services/realState';
import { GetPropertiesRequestVariables, GetPropertiesResponse } from '@/lib/types/realEstate';
import { getNextPageParam } from '@/utils/pagination';
import type { ApiErrorResponse } from 'apisauce';
import { createInfiniteQuery, createQuery } from 'react-query-kit';

export const useProperties = createQuery<
  GetPropertiesResponse | undefined,
  GetPropertiesRequestVariables,
  ApiErrorResponse<GetPropertiesResponse>
>({
  queryKey: ['/real-estate/properties'],
  fetcher: variables => getProperties(variables)
});

export const useInfiniteProperties = createInfiniteQuery<
  GetPropertiesResponse,
  GetPropertiesRequestVariables,
  ApiErrorResponse<GetPropertiesResponse>
>({
  queryKey: ['/real-estate/properties-infinite'],
  fetcher: (variables, { pageParam }) => {
    return getProperties({
      ...variables,
      offset: pageParam ?? 0
    });
  },
  getNextPageParam: lastPage => getNextPageParam(lastPage.pagination),
  initialPageParam: 0
});
