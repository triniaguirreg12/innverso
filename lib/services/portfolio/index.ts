import api from '@/config/api';
import { GetPortfolioResponse } from '@/lib/types/portfolio';

export const getPortfolio = async () => {
  const response = await api.get<GetPortfolioResponse>(`/portfolio`);

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to fetch portfolio');
};
