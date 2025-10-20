import { getProperties, getProperty } from '@/lib/services/realState';
import {
  GetPropertiesRequestVariables,
  GetPropertiesResponse,
  GetPropertyByIdRequestVariables,
  GetPropertyByIdResponse
} from '@/lib/types/realEstate';
import { getNextPageParam } from '@/utils/pagination';
import type { ApiErrorResponse } from 'apisauce';
import { createInfiniteQuery, createQuery } from 'react-query-kit';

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

export const useProperty = createQuery<
  GetPropertyByIdResponse,
  GetPropertyByIdRequestVariables,
  ApiErrorResponse<GetPropertyByIdResponse>
>({
  queryKey: ['/real-estate/properties/:id'],
  fetcher: variables => getProperty(variables)
});
