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
  long_name?: string;
  short_name?: string;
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

export interface GetLocationByIdRequestVariables {
  placeId: string;
}

export interface GetCoordinatesRequestVariables {
  address: string;
}

export interface Location {
  lat: number;
  lng: number;
}

export interface Geometry {
  location?: Location;
  locationType?: string;
  viewport?: {
    northeast?: Location;
    southwest?: Location;
  };
}

export interface GeocodingResult {
  placeId?: string;
  geometry?: Geometry;
  types?: string[];
  address_components?: AddressComponent[];
  postal_code_localities?: string[];
  partial_match?: boolean;
  formatted_address?: string;
}

export interface CoordinatesResponse {
  results: GeocodingResult[];
}

export interface ExtractedLocationData {
  zipCode: string;
  latitude?: number;
  longitude?: number;
}
