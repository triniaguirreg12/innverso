import api from '@/config/api';
import { handleServerResponse } from '@/lib/api/handleServerResponse';
import { GetPortfolioResponse } from '@/lib/types/portfolio';

export const getPortfolio = async () => {
  const response = await api.get<GetPortfolioResponse>(`/portfolio`);
  console.log('response', response.data);
  return handleServerResponse(response);
};
