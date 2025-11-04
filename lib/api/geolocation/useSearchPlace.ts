import { searchPlaces } from '@/lib/services/geolocation';
import type {
  SearchPlacesRequestVariables,
  SearchPlacesResponse,
  SearchPlacesTransformedResponse
} from '@/lib/types/geolocation';
import { useMutation } from '@tanstack/react-query';
import type { ApiErrorResponse } from 'apisauce';

export function useSearchPlace() {
  return useMutation<
    SearchPlacesTransformedResponse,
    ApiErrorResponse<SearchPlacesResponse>,
    SearchPlacesRequestVariables
  >({
    mutationKey: ['searchPlace'],
    mutationFn: (variables: SearchPlacesRequestVariables) => searchPlaces(variables)
  });
}
