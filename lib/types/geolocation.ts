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
  mainText?: string;
  secondaryText?: string;
}

export interface PlaceDetailsRequestVariables {
  placeId: string;
}

export interface AddressComponent {
  longText?: string;
  shortText?: string;
  types?: string[];
}

export interface PlaceDetails {
  addressComponents?: AddressComponent[];
  formattedAddress?: string;
}

export interface PlaceDetailsResponse {
  addressComponents?: AddressComponent[];
}

export interface ParsedAddress {
  street: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
}

export interface SearchPlacesResponse {
  results?: PlaceResult[];
}

export interface SearchPlacesTransformedResponse {
  results: SearchedPlace[];
}

