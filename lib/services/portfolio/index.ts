import api from '@/config/api';
import { GetPortfolioResponse } from '@/lib/types/portfolio';

export const getPortfolio = async () => {
  // Add timestamp to prevent HTTP caching
  const timestamp = new Date().getTime();
  const response = await api.get<GetPortfolioResponse>(`/portfolio?_t=${timestamp}`);

  if (response.ok && response.data) {
    return response.data;
  }

  throw new Error(response.problem || 'Failed to fetch portfolio');
};
