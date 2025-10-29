import api from '@/config/api';
import {
  BuyRealEstateRequestVariables,
  BuyRealEstateResponse,
  GetPropertiesRequestVariables,
  GetPropertiesResponse,
  GetPropertyByIdRequestVariables,
  GetPropertyByIdResponse
} from '@/lib/types/realEstate';

export const getProperties = async (variables: GetPropertiesRequestVariables = {}) => {
  const { limit = 10, offset = 0, search = '', orderBy = '', sort = '' } = variables;

  const response = await api.get<GetPropertiesResponse>('/real-estate/properties', {
    limit,
    offset,
    search,
    orderBy,
    sort
  });

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to fetch properties');
};

export const getProperty = async (variables: GetPropertyByIdRequestVariables) => {
  const { id } = variables;
  const response = await api.get<GetPropertyByIdResponse>(`/real-estate/properties/${id}`);

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to fetch property');
};

export const buyRealEstate = async ({ realEstateId, fractionsQuantity }: BuyRealEstateRequestVariables) => {
  const response = await api.post<BuyRealEstateResponse>('/real-estate/holdings', {
    realEstateId,
    fractionsQuantity
  });

  if (response.ok && response.data) {
    return response;
  }

  throw new Error(response.problem || 'Failed to buy real estate');
};
