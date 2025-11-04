export interface SearchPlacesRequestVariables {
  query: string;
  region: string;
}

export interface PlacePrediction {
  types?: string[];
  place?: string;
  placeId?: string;
  structuredFormat?: {
    mainText?: {
      matches?: Array<{ startOffset: number; endOffset: number }>;
      text?: string;
    };
    secondaryText?: {
      text?: string;
    };
  };
  text?: {
    matches?: Array<{ startOffset: number; endOffset: number }>;
    text?: string;
  };
}

export interface PlaceResult {
  placePrediction?: PlacePrediction;
}

export interface SearchedPlace {
  id: string;
  description: string;
  placeId: string;
}

export interface SearchPlacesResponse {
  results?: PlaceResult[];
}

export interface SearchPlacesTransformedResponse {
  results: SearchedPlace[];
}

