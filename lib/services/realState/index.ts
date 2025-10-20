import api from '@/config/api';
import { GetPropertiesRequestVariables, GetPropertiesResponse } from '@/lib/types/realEstate';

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
