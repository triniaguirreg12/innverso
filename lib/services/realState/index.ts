import api from '@/config/api';
import { GetRealEstateRequestVariables, GetRealEstateResponse } from '@/lib/types/realEstate';

export const getRealEstate = async (variables: GetRealEstateRequestVariables = {}) => {
  const { limit = 10, offset = 0, search = '', orderBy = '', sort = '' } = variables;

  return api.get<GetRealEstateResponse>('/realestate', {
    limit,
    offset,
    search,
    orderBy,
    sort
  });
};
