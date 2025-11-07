import { getCoordinatesFromAddress, searchPlaces } from '@/lib/services/geolocation';
import type {
  ExtractedLocationData,
  GetCoordinatesRequestVariables,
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

export function useGetCoordinatesFromAddress() {
  return useMutation<ExtractedLocationData, Error, GetCoordinatesRequestVariables>({
    mutationKey: ['getCoordinatesFromAddress'],
    mutationFn: (variables: GetCoordinatesRequestVariables) => getCoordinatesFromAddress(variables)
  });
}
