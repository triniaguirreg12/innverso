import api from '@/config/api';
import { handleServerResponse } from '@/lib/api/handleServerResponse';
import type {
  CoordinatesResponse,
  ExtractedLocationData,
  GetCoordinatesRequestVariables,
  GetLocationByIdRequestVariables,
  SearchPlacesRequestVariables,
  SearchPlacesResponse,
  SearchPlacesTransformedResponse,
  SearchedPlace
} from '@/lib/types/geolocation';

const unavailableRegionsRegex = /(Alaska|AK|New York|NY)/i;

export const searchPlaces = async (
  variables: SearchPlacesRequestVariables
): Promise<SearchPlacesTransformedResponse> => {
  const { query, region } = variables;

  const response = await api.post<SearchPlacesResponse>(
    `/payment_gateway/places?query=${encodeURIComponent(query)}&region=${region}`,
    {}
  );

  const data = handleServerResponse(response);

  const results = (data.results || [])
    .map((result): SearchedPlace | null => {
      const prediction = result.placePrediction;
      if (!prediction) return null;

      let description = '';
      if (prediction.text?.text) {
        description = prediction.text.text;
      } else {
        const main = prediction.structuredFormat?.mainText?.text || '';
        const secondary = prediction.structuredFormat?.secondaryText?.text || '';
        description = `${main}${secondary ? ', ' + secondary : ''}`.trim();
      }

      return {
        id: prediction.placeId || '',
        description: description,
        placeId: prediction.placeId || '',
        mainText: prediction.structuredFormat?.mainText?.text,
        secondaryText: prediction.structuredFormat?.secondaryText?.text
      };
    })
    .filter((item): item is SearchedPlace => {
      if (!item) return false;
      const isUnavailable = unavailableRegionsRegex.test(item.description);
      return !isUnavailable;
    });

  return {
    results
  };
};

export const getCoordinatesFromAddress = async (
  variables: GetCoordinatesRequestVariables
): Promise<ExtractedLocationData> => {
  const { address } = variables;
  const response = await api.get<CoordinatesResponse>(`/payment_gateway/coordinates?address=${address}`);

  const data = handleServerResponse(response);

  if (!data.results || data.results.length === 0) {
    throw new Error('No results found for the provided address');
  }

  const firstResult = data.results[0];

  const zipCodeComponent = firstResult.address_components?.find(component =>
    component.types?.includes('postal_code')
  );

  const zipCode = zipCodeComponent?.long_name ?? '';

  const latitude = firstResult.geometry?.location?.lat;
  const longitude = firstResult.geometry?.location?.lng;

  return {
    zipCode,
    latitude,
    longitude
  };
};
