import api from '@/config/api';
import { handleServerResponse } from '@/lib/api/handleServerResponse';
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

  return await api.get<GetPropertiesResponse>('/real-estate/properties', {
    limit,
    offset,
    search,
    orderBy,
    sort
  });
};

export const getProperty = async (variables: GetPropertyByIdRequestVariables) => {
  const { id } = variables;
  return await api.get<GetPropertyByIdResponse>(`/real-estate/properties/${id}`);
};

export const buyRealEstate = async ({ realEstateId, fractionsQuantity }: BuyRealEstateRequestVariables) =>
  await api.post<BuyRealEstateResponse>(
    '/real-estate/holdings',
    {
      realEstateId,
      fractionsQuantity
    },
    { timeout: 40000 }
  );
