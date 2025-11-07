import api from '@/config/api';
import { handleServerResponse } from '@/lib/api/handleServerResponse';
import type {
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
